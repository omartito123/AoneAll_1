from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    app_env: str = "development"
    service_port: int = 8001
    database_url: str = "postgresql+asyncpg://aoneall:password@localhost:5432/aoneall_dev"
    redis_url: str = "redis://localhost:6379"
    openai_api_key: str = ""
    openai_embedding_model: str = "text-embedding-3-small"
    vector_dimensions: int = 1536
    allowed_origins: list[str] = ["http://localhost:3000"]
    recommendation_cache_ttl: int = 300  # 5 minutes
    model_path: str = "./models"

    class Config:
        env_file = ".env"
        case_sensitive = False


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
