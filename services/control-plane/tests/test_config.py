from app.adapters.vast_adapter import VastAdapter
from app.core.config import settings


def test_optional_database_url_is_valid_configuration():
    assert settings.DATABASE_URL is None or isinstance(settings.DATABASE_URL, str)


def test_provider_keys_are_not_required_for_import():
    assert isinstance(settings.RUNPOD_API_KEY, str)


def test_vast_adapter_reads_vastai_api_key(monkeypatch):
    monkeypatch.setattr(settings, "VASTAI_API_KEY", "test-vast-key")
    adapter = VastAdapter()
    assert adapter.api_key == "test-vast-key"
    assert adapter.headers["Authorization"] == "Bearer test-vast-key"

    explicit_adapter = VastAdapter(api_key="explicit-key")
    assert explicit_adapter.api_key == "explicit-key"
