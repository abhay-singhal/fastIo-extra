import httpx
import pytest

BASE_URL = "http://localhost:8001"


@pytest.fixture(scope="session")
def base_url():
    return BASE_URL
