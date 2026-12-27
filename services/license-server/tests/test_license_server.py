import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.pool import StaticPool
from sqlmodel import Session, SQLModel, create_engine

SERVICE_ROOT = Path(__file__).resolve().parents[1]
if str(SERVICE_ROOT) not in sys.path:
    sys.path.insert(0, str(SERVICE_ROOT))

from app.database import get_session
from app.main import app, get_cors_origins
from app.models import License


@pytest.fixture()
def db_session():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        yield session


@pytest.fixture()
def client(db_session):
    def override_get_session():
        yield db_session

    app.dependency_overrides[get_session] = override_get_session
    test_client = TestClient(app)
    yield test_client
    app.dependency_overrides.clear()


def test_verify_valid_and_unknown_license(client, db_session):
    db_session.add(License(license_key="COMPUTEHUB-1111-2222-3333", email="pro@example.com"))
    db_session.commit()

    valid_res = client.post("/api/verify", json={"license_key": "computehub-1111-2222-3333"})
    assert valid_res.status_code == 200
    body = valid_res.json()
    assert body["valid"] is True
    assert body["activated_at"] is not None

    invalid_res = client.post("/api/verify", json={"license_key": "COMPUTEHUB-UNKNOWN"})
    assert invalid_res.status_code == 200
    assert invalid_res.json()["valid"] is False


def test_revoke_license_and_subsequent_verify(client, db_session, monkeypatch):
    monkeypatch.setenv("ENVIRONMENT", "development")
    monkeypatch.setenv("API_SECRET_KEY", "test-admin-secret")

    db_session.add(License(license_key="COMPUTEHUB-AAAA-BBBB-CCCC"))
    db_session.commit()

    wrong_secret = client.post(
        "/api/revoke",
        json={
            "license_key": "COMPUTEHUB-AAAA-BBBB-CCCC",
            "reason": "refunded",
            "api_secret": "wrong-secret",
        },
    )
    assert wrong_secret.status_code == 403

    revoke_res = client.post(
        "/api/revoke",
        json={
            "license_key": "COMPUTEHUB-AAAA-BBBB-CCCC",
            "reason": "refunded",
            "api_secret": "test-admin-secret",
        },
    )
    assert revoke_res.status_code == 200
    assert revoke_res.json()["success"] is True

    verify_after = client.post("/api/verify", json={"license_key": "COMPUTEHUB-AAAA-BBBB-CCCC"})
    assert verify_after.status_code == 200
    assert verify_after.json()["valid"] is False
    assert "refunded" in verify_after.json()["message"]


def test_production_rejects_default_or_empty_api_secret(client, db_session, monkeypatch):
    db_session.add(License(license_key="COMPUTEHUB-PROD-0001"))
    db_session.commit()

    monkeypatch.setenv("ENVIRONMENT", "production")

    # Empty API_SECRET_KEY in production must be refused
    monkeypatch.delenv("API_SECRET_KEY", raising=False)
    res_empty = client.post(
        "/api/revoke",
        json={
            "license_key": "COMPUTEHUB-PROD-0001",
            "reason": "abuse",
            "api_secret": "",
        },
    )
    assert res_empty.status_code == 500

    # Default placeholder secret in production must be refused
    monkeypatch.setenv("API_SECRET_KEY", "change-me-in-production")
    res_default = client.post(
        "/api/revoke",
        json={
            "license_key": "COMPUTEHUB-PROD-0001",
            "reason": "abuse",
            "api_secret": "change-me-in-production",
        },
    )
    assert res_default.status_code == 500

    # Explicit strong secret in production works
    monkeypatch.setenv("API_SECRET_KEY", "super-strong-prod-secret")
    res_ok = client.post(
        "/api/revoke",
        json={
            "license_key": "COMPUTEHUB-PROD-0001",
            "reason": "abuse",
            "api_secret": "super-strong-prod-secret",
        },
    )
    assert res_ok.status_code == 200
    assert res_ok.json()["success"] is True


def test_cors_origins_validation(monkeypatch):
    monkeypatch.setenv("ENVIRONMENT", "development")
    monkeypatch.delenv("CORS_ALLOWED_ORIGINS", raising=False)
    assert get_cors_origins() == ["http://localhost:3000"]

    monkeypatch.setenv("ENVIRONMENT", "production")
    monkeypatch.setenv("CORS_ALLOWED_ORIGINS", "*")
    with pytest.raises(RuntimeError, match="CORS_ALLOWED_ORIGINS"):
        get_cors_origins()

    monkeypatch.setenv("CORS_ALLOWED_ORIGINS", "   ")
    with pytest.raises(RuntimeError, match="CORS_ALLOWED_ORIGINS"):
        get_cors_origins()

    monkeypatch.setenv("CORS_ALLOWED_ORIGINS", "https://computehub.pardpro.ca, https://api.computehub.pardpro.ca")
    assert get_cors_origins() == [
        "https://computehub.pardpro.ca",
        "https://api.computehub.pardpro.ca",
    ]
