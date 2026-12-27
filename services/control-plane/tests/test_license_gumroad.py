from unittest.mock import MagicMock

import pytest
from cryptography.fernet import Fernet
from sqlmodel import Session, SQLModel, create_engine

from app.services.license_checker import LicenseChecker


@pytest.fixture()
def session():
    engine = create_engine("sqlite://")
    SQLModel.metadata.create_all(engine)
    with Session(engine) as db:
        yield db


@pytest.fixture()
def encryption_key(monkeypatch):
    key = Fernet.generate_key().decode()
    monkeypatch.setenv("ENCRYPTION_KEY", key)
    monkeypatch.setattr("app.core.encryption._encryption_instance", None)
    return key


def test_validate_format_supports_gumroad_and_computehub(session):
    checker = LicenseChecker(session)

    # Valid Gumroad keys (hex, case-insensitive, trimmed)
    assert checker.validate_format("A1B2C3D4-E5F60718-9A0B1C2D-3E4F5A6B") is True
    assert checker.validate_format("  a1b2c3d4-e5f60718-9a0b1c2d-3e4f5a6b  ") is True

    # Valid ComputeHub keys
    assert checker.validate_format("COMPUTEHUB-A1B2-C3D4-E5F6-G7H8") is True
    assert checker.validate_format("  computehub-a1b2-c3d4-e5f6-g7h8 ") is True

    # Invalid keys
    assert checker.validate_format("") is False
    assert checker.validate_format("INVALID-KEY") is False
    assert checker.validate_format("GGGGGGGG-BBBBBBBB-CCCCCCCC-DDDDDDDD") is False  # non-hex in Gumroad format
    assert checker.validate_format("COMPUTEHUB-123-4567-8901-2345") is False


def test_mask_license_key_handles_both_formats(session):
    checker = LicenseChecker(session)

    assert (
        checker._mask_license_key("COMPUTEHUB-A1B2-C3D4-E5F6-G7H8")
        == "COMPUTEHUB-****-****-****-G7H8"
    )
    assert (
        checker._mask_license_key("AAAAAAAA-BBBBBBBB-CCCCCCCC-DDDDDDDD")
        == "********-****-****-DDDDDDDD"
    )
    assert checker._mask_license_key("UNEXPECTED") == "****-****-****-****"


def test_activate_gumroad_license_success(monkeypatch, session, encryption_key):
    gumroad_key = "a1b2c3d4-e5f60718-9a0b1c2d-3e4f5a6b"
    normalized_key = gumroad_key.upper()
    monkeypatch.delenv("GUMROAD_PRODUCT_ID", raising=False)
    monkeypatch.delenv("LICENSE_SERVER_URL", raising=False)

    mock_response = MagicMock()
    mock_response.status_code = 200
    mock_response.raise_for_status.return_value = None
    mock_response.json.return_value = {
        "success": True,
        "uses": 1,
        "purchase": {
            "refunded": False,
            "chargebacked": False,
            "disputed": False,
        },
    }

    captured = {}

    def fake_post(url, data=None, json=None, timeout=None):
        captured["url"] = url
        captured["data"] = data
        captured["json"] = json
        captured["timeout"] = timeout
        return mock_response

    monkeypatch.setattr("app.services.license_checker.requests.post", fake_post)

    checker = LicenseChecker(session)
    result = checker.activate_license(gumroad_key)

    assert captured["url"] == "https://api.gumroad.com/v2/licenses/verify"
    assert captured["data"] == {
        "product_id": "RRhh2zqH1FQlAGjFjU71Mg==",
        "license_key": normalized_key,
        "increment_uses_count": "true",
    }
    assert captured["timeout"] == 10

    assert result["success"] is True
    assert result["is_pro_enabled"] is True
    assert result["license_key"] == "********-****-****-3E4F5A6B"

    assert checker.is_pro_enabled() is True

    status = checker.get_license_status()
    assert status["is_pro_enabled"] is True
    assert status["license_key"] == "********-****-****-3E4F5A6B"


@pytest.mark.parametrize(
    "payload,expected_error",
    [
        (
            {"success": True, "purchase": {"refunded": True}},
            "refunded",
        ),
        (
            {"success": True, "purchase": {"chargebacked": True}},
            "chargebacked",
        ),
        (
            {"success": True, "purchase": {"disputed": True}},
            "disputed",
        ),
        (
            {"success": False, "message": "That license does not exist for the provided product."},
            "That license does not exist",
        ),
    ],
)
def test_activate_gumroad_license_rejects_invalid_or_revoked(
    monkeypatch, session, encryption_key, payload, expected_error
):
    mock_response = MagicMock()
    mock_response.status_code = 200 if payload.get("success") else 404
    mock_response.raise_for_status.return_value = None
    mock_response.json.return_value = payload

    monkeypatch.setattr(
        "app.services.license_checker.requests.post",
        lambda *args, **kwargs: mock_response,
    )

    checker = LicenseChecker(session)
    with pytest.raises(ValueError, match=expected_error):
        checker.activate_license("AAAAAAAA-BBBBBBBB-CCCCCCCC-DDDDDDDD")

    assert checker.is_pro_enabled() is False


def test_computehub_key_still_requires_license_server_url(monkeypatch, session, encryption_key):
    monkeypatch.delenv("LICENSE_SERVER_URL", raising=False)

    checker = LicenseChecker(session)
    with pytest.raises(ValueError, match="not configured"):
        checker.activate_license("COMPUTEHUB-A1B2-C3D4-E5F6-G7H8")

    assert checker.is_pro_enabled() is False
