import jwt
import pytest
from fastapi import HTTPException
from fastapi.security import HTTPAuthorizationCredentials
from sqlmodel import Session, SQLModel, create_engine

from app.api.v1.local_auth import LocalLoginRequest, local_login, local_me
from app.core import auth
from app.core.config import Settings
from app.core.models import User


@pytest.fixture()
def session():
    engine = create_engine("sqlite://")
    SQLModel.metadata.create_all(engine)
    with Session(engine) as db:
        yield db


def test_local_login_success_and_token_verification(monkeypatch, session):
    monkeypatch.setenv("AUTH_MODE", "local")
    monkeypatch.setenv("SECRET_KEY", "unit-test-secret-key-at-least-32-bytes")
    monkeypatch.setenv("LOCAL_ADMIN_EMAIL", "admin@computehub.local")
    monkeypatch.setenv("LOCAL_ADMIN_PASSWORD", "strong-local-password")
    monkeypatch.setenv("ENVIRONMENT", "development")

    result = local_login(
        LocalLoginRequest(email="admin@computehub.local", password="strong-local-password"),
        session=session,
    )

    assert result["token_type"] == "bearer"
    assert result["user"] == {"email": "admin@computehub.local", "role": "admin"}
    token = result["access_token"]
    assert isinstance(token, str) and len(token) > 20

    credentials = HTTPAuthorizationCredentials(scheme="Bearer", credentials=token)
    current_user = auth.get_current_user(credentials, session)
    assert current_user.email == "admin@computehub.local"
    assert current_user.auth_provider == "local"
    assert current_user.clerk_id == "local:admin@computehub.local"

    admin_user = auth.require_admin(credentials, session)
    assert admin_user.id == current_user.id

    me = local_me(current_user=current_user)
    assert me == {
        "email": "admin@computehub.local",
        "role": "admin",
        "auth_mode": "local",
    }


def test_local_login_rejects_wrong_password(monkeypatch, session):
    monkeypatch.setenv("AUTH_MODE", "local")
    monkeypatch.setenv("LOCAL_ADMIN_EMAIL", "admin@computehub.local")
    monkeypatch.setenv("LOCAL_ADMIN_PASSWORD", "correct-password")

    with pytest.raises(HTTPException) as exc:
        local_login(
            LocalLoginRequest(email="admin@computehub.local", password="wrong-password"),
            session=session,
        )
    assert exc.value.status_code == 401


def test_local_login_disabled_in_clerk_mode(monkeypatch, session):
    monkeypatch.setenv("AUTH_MODE", "clerk")

    with pytest.raises(HTTPException) as exc:
        local_login(
            LocalLoginRequest(email="admin@computehub.local", password="computehub-dev-password"),
            session=session,
        )
    assert exc.value.status_code == 404


def test_tampered_hs256_token_rejected(monkeypatch, session):
    monkeypatch.setenv("AUTH_MODE", "local")
    monkeypatch.setenv("SECRET_KEY", "real-secret-key-with-sufficient-length")

    forged_token = jwt.encode(
        {
            "sub": "local:admin@computehub.local",
            "email": "admin@computehub.local",
            "role": "admin",
            "public_metadata": {"role": "admin"},
            "iss": "computehub-local",
            "iat": 1700000000,
            "exp": 4102444800,
        },
        "wrong-signing-key-with-sufficient-length",
        algorithm="HS256",
    )

    with pytest.raises(HTTPException) as exc:
        auth.verify_token(forged_token, session)
    assert exc.value.status_code == 401


def test_production_guard_rejects_default_local_admin_password():
    with pytest.raises(ValueError, match="LOCAL_ADMIN_PASSWORD"):
        Settings(
            _env_file=None,
            ENVIRONMENT="production",
            AUTH_MODE="local",
            POSTGRES_PASSWORD="strong-db-password",
            MINIO_ACCESS_KEY="strong-minio-key",
            MINIO_SECRET_KEY="strong-minio-secret",
            SECRET_KEY="strong-jwt-secret-key",
            LOCAL_ADMIN_PASSWORD="computehub-dev-password",
            DRY_RUN=False,
        )

    valid = Settings(
        _env_file=None,
        ENVIRONMENT="production",
        AUTH_MODE="local",
        POSTGRES_PASSWORD="strong-db-password",
        MINIO_ACCESS_KEY="strong-minio-key",
        MINIO_SECRET_KEY="strong-minio-secret",
        SECRET_KEY="strong-jwt-secret-key",
        LOCAL_ADMIN_PASSWORD="custom-strong-admin-password",
        DRY_RUN=False,
    )
    assert valid.AUTH_MODE == "local"
