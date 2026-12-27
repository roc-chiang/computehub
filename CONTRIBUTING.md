# Contributing to ComputeHub

Thank you for your interest in contributing to **ComputeHub**! We welcome bug fixes, documentation improvements, new GPU cloud provider adapters, and feature contributions.

---

## Local Development Setup

### Prerequisites
- **Python 3.11+**
- **Node.js 20+** and `npm`
- **Git**

### 1. Control Plane Backend (`services/control-plane`)
```bash
cd services/control-plane
python -m venv .venv
# Linux/macOS: source .venv/bin/activate
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. License Server (`services/license-server`, optional)
```bash
cd services/license-server
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

### 3. Frontend (`web`)
```bash
cd web
npm ci
npm run dev
```

The frontend runs on `http://localhost:3000` and connects to the Control Plane API at `http://localhost:8000`.

---

## Running Tests

### Backend Tests
Run the Control Plane unit & security tests:
```bash
cd services/control-plane
python -m pytest tests/test_config.py tests/test_security_boundaries.py
```

Run the License Server tests:
```bash
cd services/license-server
python -m pytest tests/test_license_server.py
```

### Frontend Build Check
```bash
cd web
npm run build
```

---

## Pull Request Guidelines

1. **Fork & branch** from `main` using a descriptive branch name (e.g., `feat/lambda-adapter` or `fix/vast-api-key`).
2. **Keep changes focused**: avoid unrelated formatting churn or stray files (`.db`, `.tmp`, local reports).
3. **Add or update tests** for every bug fix and new feature.
4. **Never commit secrets**: do not include real API keys, `.env` files, or private certificates.
5. **Describe your changes clearly** using the PR template and link any related issues.

---

## Implementing a New `ProviderAdapter`

ComputeHub abstracts GPU cloud providers behind `ProviderAdapter` and `ProviderAdapterTemplate` in `services/control-plane/app/adapters/base.py`.

Using `ProviderAdapterTemplate` gives you a standardized `check_gpu_availability()` workflow out of the box.

### Step 1: Create Your Adapter Class
Add a new file `services/control-plane/app/adapters/<provider>_adapter.py` subclassing `ProviderAdapterTemplate`:

```python
from typing import Any, Dict, Optional
from app.adapters.base import ProviderAdapterTemplate
from app.core.config import settings


class MyCloudAdapter(ProviderAdapterTemplate):
    def __init__(self, api_key: Optional[str] = None, config: Optional[Dict[str, Any]] = None):
        self.api_key = api_key or settings.MYCLOUD_API_KEY
        self.config = config or {}

    # 1. ProviderAdapterTemplate availability hooks
    def _map_gpu_type(self, gpu_type: str) -> str:
        return {"RTX 4090": "gpu_rtx4090"}.get(gpu_type, gpu_type)

    async def _fetch_availability_data(self, gpu_type: str) -> Any:
        # Call provider API with httpx.AsyncClient
        ...

    def _parse_availability_response(self, data: Any) -> Dict[str, Any]:
        return {
            "available": bool(data.get("count", 0) > 0),
            "count": data.get("count", 0),
            "price": float(data.get("price_per_hour", 0.0)),
            "regions": data.get("regions", []),
        }

    # 2. Core ProviderAdapter lifecycle methods
    async def create_instance(self, deployment_id: str, gpu_type: str, image: str, env: Dict[str, str] = None) -> Dict[str, Any]: ...
    async def get_status(self, instance_id: str) -> Dict[str, Any]: ...
    async def delete_instance(self, instance_id: str) -> bool: ...
    async def stop_instance(self, instance_id: str) -> bool: ...
    async def start_instance(self, instance_id: str) -> bool: ...
    async def restart_instance(self, instance_id: str) -> bool: ...
    async def get_pricing(self, gpu_type: str) -> Optional[float]: ...
    async def get_logs(self, instance_id: str, lines: int = 100, since: Optional[Any] = None) -> list[str]: ...
    async def get_metrics(self, instance_id: str) -> Dict[str, Any]: ...
```

### Step 2: Register the Provider
1. Add the API key setting (optional, default `""`) in `services/control-plane/app/core/config.py`.
2. Add the provider enum value in `ProviderType` (`services/control-plane/app/core/models.py`).
3. Wire the adapter in `ProviderManager` (`services/control-plane/app/core/provider_manager.py`).
4. Add unit tests (mocking HTTP responses—no live API calls in CI) under `services/control-plane/tests/`.
