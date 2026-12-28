
import base64
from datetime import datetime, timedelta, timezone
from typing import Optional
import jwt
import requests
import os
from jwt.algorithms import RSAAlgorithm
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlmodel import Session, select
from app.core.config import settings
from app.core.db import get_session
from app.core.models import SystemSetting, User

# Cache for JWKS keys to avoid fetching on every request
_jwks_cache = {}
security = HTTPBearer()
LOCAL_JWT_ISSUER = "computehub-local"


def get_auth_mode() -> str:
    """Return active authentication mode ('clerk' or 'local')."""
    return os.getenv("AUTH_MODE", settings.AUTH_MODE).strip().lower() or "clerk"


def _get_local_jwt_secret() -> str:
    return os.getenv("SECRET_KEY", settings.SECRET_KEY)


def create_local_access_token(email: str, role: str = "admin", expires_hours: int = 24) -> str:
    """Sign an HS256 JWT for local self-hosted authentication."""
    now = datetime.now(timezone.utc)
    payload = {
        "sub": f"local:{email}",
        "email": email,
        "role": role,
        "public_metadata": {"role": role},
        "iss": LOCAL_JWT_ISSUER,
        "iat": int(now.timestamp()),
        "exp": int((now + timedelta(hours=expires_hours)).timestamp()),
    }
    return jwt.encode(payload, _get_local_jwt_secret(), algorithm="HS256")

def _derive_issuer_from_publishable_key(publishable_key: Optional[str]) -> Optional[str]:
    """Decode Clerk frontend API host from a pk_test_ / pk_live_ publishable key."""
    if not publishable_key:
        return None
    key = publishable_key.strip()
    for prefix in ("pk_test_", "pk_live_"):
        if key.startswith(prefix):
            encoded = key[len(prefix):]
            padding = "=" * (-len(encoded) % 4)
            try:
                decoded = base64.b64decode(encoded + padding).decode("utf-8").strip().rstrip("$")
                if decoded and "." in decoded and " " not in decoded:
                    return f"https://{decoded.rstrip('/')}"
            except Exception:
                return None
    return None


def get_clerk_issuer(session: Optional[Session] = None) -> str:
    """Get Clerk issuer URL from env var or derive it from the configured publishable key."""
    # 1. Explicit CLERK_ISSUER_URL env var takes highest priority
    issuer = (os.getenv("CLERK_ISSUER_URL") or "").strip().rstrip("/")
    if issuer:
        return issuer

    # 2. Derive exact Clerk instance issuer from publishable key (env or DB SystemSetting)
    publishable_key = (
        os.getenv("CLERK_PUBLISHABLE_KEY")
        or os.getenv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY")
    )
    if not publishable_key and session is not None:
        setting = session.exec(
            select(SystemSetting).where(SystemSetting.key == "clerk_publishable_key")
        ).first()
        if setting and setting.value:
            publishable_key = setting.value

    derived_issuer = _derive_issuer_from_publishable_key(publishable_key)
    if derived_issuer:
        return derived_issuer

    # 3. Fallback if only CLERK_SECRET_KEY is configured
    clerk_secret = os.getenv("CLERK_SECRET_KEY", "")
    if clerk_secret.startswith("sk_test_"):
        return "https://clerk.accounts.dev"
    elif clerk_secret.startswith("sk_live_"):
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="CLERK_ISSUER_URL environment variable required for production"
        )
    else:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Authentication not configured (CLERK_SECRET_KEY or CLERK_ISSUER_URL missing)"
        )

def verify_token(token: str, session: Session) -> dict:
    if get_auth_mode() == "local":
        try:
            return jwt.decode(
                token,
                _get_local_jwt_secret(),
                algorithms=["HS256"],
                issuer=LOCAL_JWT_ISSUER,
                options={"require": ["exp", "iat", "sub", "iss"]},
            )
        except Exception as e:
            print(f"[AUTH ERROR] Local token verification failed: {e}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )

    issuer = get_clerk_issuer(session)
    jwks_url = f"{issuer}/.well-known/jwks.json"
    try:
        # Fetch JWKS if not cached or force refresh on failure
        # For simplicity in this logic, we'll try to use cache, if fail, fetch again
        header = jwt.get_unverified_header(token)
        kid = header.get("kid")
        
        public_key = _jwks_cache.get(kid)
        
        if not public_key:
            # Fetch JWKS
            try:
                response = requests.get(jwks_url, timeout=5) # Add timeout
                response.raise_for_status()
                jwks = response.json()
                
                for key in jwks["keys"]:
                    _jwks_cache[key["kid"]] = RSAAlgorithm.from_jwk(key)
                
                public_key = _jwks_cache.get(kid)
            except Exception as jwks_error:
                print(f"[AUTH WARNING] Failed to fetch JWKS from {jwks_url}: {jwks_error}")
                # Fallback: Check if we have a hardcoded public key in env (useful for air-gapped or DNS issues)
                fallback_key = os.getenv("CLERK_PEM_PUBLIC_KEY")
                if fallback_key:
                    print("[AUTH] Using fallback CLERK_PEM_PUBLIC_KEY from environment")
                    
                    # Ensure PEM format is correct (fix newlines if they are spaces)
                    if "-----BEGIN PUBLIC KEY-----" in fallback_key:
                        # Normalize: Try to fix if it was pasted as one line
                        # 1. Ensure header/footer have newlines
                        fallback_key = fallback_key.replace("-----BEGIN PUBLIC KEY-----", "-----BEGIN PUBLIC KEY-----\n")
                        fallback_key = fallback_key.replace("-----END PUBLIC KEY-----", "\n-----END PUBLIC KEY-----")
                        # 2. If the body still has spaces instead of newlines, fix it
                        body_start = fallback_key.find("-----BEGIN PUBLIC KEY-----\n") + 27
                        body_end = fallback_key.find("\n-----END PUBLIC KEY-----")
                        if body_start != -1 and body_end != -1:
                            body = fallback_key[body_start:body_end].strip()
                            if " " in body:
                                body = body.replace(" ", "\n")
                                fallback_key = f"-----BEGIN PUBLIC KEY-----\n{body}\n-----END PUBLIC KEY-----"
                    
                    public_key = fallback_key.replace("\\n", "\n") # Handle literal \n chars too
                else:
                    raise jwks_error

            if not public_key:
                 raise Exception("Public key not found in JWKS and no fallback key provided")

        # Decode and verify
        audience = os.getenv("CLERK_AUDIENCE")
        if not audience and os.getenv("ENVIRONMENT", "development") == "production":
            raise RuntimeError("CLERK_AUDIENCE is required in production")
        decode_options = {"verify_aud": bool(audience)}
            
        payload = jwt.decode(
            token,
            public_key,
            algorithms=["RS256"],
            issuer=issuer,
            audience=audience,
            options=decode_options
        )
        
        return payload

    except Exception as e:
        print(f"[AUTH ERROR] Token verification failed: {e}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )


def get_current_user_id(token: str, session: Session) -> str:
    """
    Extract user_id from JWT token.
    Convenience function for endpoints that only need the user_id.
    """
    payload = verify_token(token, session)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User ID not found in token"
        )
    return user_id


def _get_or_create_user(payload: dict, session: Session) -> User:
    clerk_id = payload.get("sub")
    if not clerk_id:
        raise HTTPException(status_code=401, detail="User ID not found in token")

    user = session.exec(select(User).where(User.clerk_id == clerk_id)).first()
    if user:
        if not user.is_active:
            raise HTTPException(status_code=403, detail="User account is disabled")
        return user

    email = payload.get("email")
    if not email:
        raise HTTPException(status_code=400, detail="Authenticated token does not include an email address")
    auth_provider = "local" if payload.get("iss") == LOCAL_JWT_ISSUER else "clerk"
    user = session.exec(select(User).where(User.email == email)).first()
    if user:
        user.clerk_id = clerk_id
        user.auth_provider = auth_provider
    else:
        user = User(email=email, clerk_id=clerk_id, auth_provider=auth_provider, plan="free")

    session.add(user)
    session.commit()
    session.refresh(user)
    return user


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    session: Session = Depends(get_session),
) -> User:
    payload = verify_token(credentials.credentials, session)
    return _get_or_create_user(payload, session)


def require_admin(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    session: Session = Depends(get_session),
) -> User:
    payload = verify_token(credentials.credentials, session)
    metadata = payload.get("public_metadata") or payload.get("metadata") or {}
    role = payload.get("role") or metadata.get("role")
    if role != "admin":
        raise HTTPException(status_code=403, detail="Administrator access required")
    return _get_or_create_user(payload, session)
