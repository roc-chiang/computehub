"""
License Verification Server - Main Application
"""

import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import init_db
from app.api import verify


def get_cors_origins() -> list[str]:
    """Resolve and validate allowed CORS origins from environment variables."""
    environment = os.getenv("ENVIRONMENT", "development").strip().lower()
    cors_origins = [
        origin.strip()
        for origin in os.getenv("CORS_ALLOWED_ORIGINS", "http://localhost:3000").split(",")
        if origin.strip()
    ]
    if environment == "production" and (not cors_origins or "*" in cors_origins):
        raise RuntimeError("CORS_ALLOWED_ORIGINS must contain explicit origins in production")
    return cors_origins


# Create FastAPI app
app = FastAPI(
    title="ComputeHub License Server",
    description="License verification service for ComputeHub Pro",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=get_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database
@app.on_event("startup")
def on_startup():
    init_db()
    print("[License Server] Database initialized")

# Include routers
app.include_router(verify.router)

# Health check
@app.get("/health")
def health_check():
    return {"status": "ok", "service": "license-server"}

# Root endpoint
@app.get("/")
def root():
    return {
        "service": "ComputeHub License Verification Server",
        "version": "1.0.0",
        "endpoints": {
            "verify": "POST /api/verify",
            "revoke": "POST /api/revoke (admin only)",
            "health": "GET /health"
        }
    }
