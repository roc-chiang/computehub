import hmac
import os
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlmodel import Session, select

from app.core.auth import create_local_access_token, get_auth_mode, get_current_user
from app.core.config import settings
from app.core.db import get_session
from app.core.models import User

router = APIRouter()

DEFAULT_LOCAL_ADMIN_PASSWORD = "computehub-dev-password"


class LocalLoginRequest(BaseModel):
    email: str
    password: str


@router.post("/local/login")
def local_login(
    body: LocalLoginRequest,
    session: Session = Depends(get_session),
):
    """Authenticate against configured local admin credentials when AUTH_MODE=local."""
    if get_auth_mode() != "local":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Local authentication is disabled",
        )

    expected_email = os.getenv("LOCAL_ADMIN_EMAIL", settings.LOCAL_ADMIN_EMAIL).strip()
    expected_password = os.getenv("LOCAL_ADMIN_PASSWORD", settings.LOCAL_ADMIN_PASSWORD)
    environment = os.getenv("ENVIRONMENT", settings.ENVIRONMENT).strip().lower()

    if environment == "production" and (
        not expected_password or expected_password == DEFAULT_LOCAL_ADMIN_PASSWORD
    ):
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Local admin password is not safely configured for production",
        )

    email_ok = hmac.compare_digest(
        body.email.strip().lower().encode("utf-8"),
        expected_email.lower().encode("utf-8"),
    )
    password_ok = bool(expected_password) and hmac.compare_digest(
        body.password.encode("utf-8"),
        expected_password.encode("utf-8"),
    )

    if not (email_ok and password_ok):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    local_sub = f"local:{expected_email}"
    user = session.exec(select(User).where(User.clerk_id == local_sub)).first()
    if not user:
        user = session.exec(select(User).where(User.email == expected_email)).first()

    if user:
        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="User account is disabled",
            )
        user.clerk_id = local_sub
        user.auth_provider = "local"
    else:
        user = User(
            email=expected_email,
            clerk_id=local_sub,
            auth_provider="local",
            plan="free",
        )

    session.add(user)
    session.commit()
    session.refresh(user)

    token = create_local_access_token(email=user.email, role="admin")
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "email": user.email,
            "role": "admin",
        },
    }


@router.get("/local/me")
def local_me(current_user: User = Depends(get_current_user)):
    """Return the authenticated local user profile."""
    if get_auth_mode() != "local":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Local authentication is disabled",
        )

    return {
        "email": current_user.email,
        "role": "admin",
        "auth_mode": "local",
    }
