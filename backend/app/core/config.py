from typing import List
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

    DEBUG: bool = Field(default=False, env="DEBUG")
    ENVIRONMENT: str = Field(default="development", env="PYTHON_ENV")
    SECRET_KEY: str = Field(..., env="SECRET_KEY")
    CORS_ORIGINS: List[str] = ["http://localhost:3000"]

    # Postgres Configurations
    POSTGRES_USER: str = "forgemind_admin"
    POSTGRES_PASSWORD: str = "forgemind_extremely_secure_password"
    POSTGRES_DB: str = "forgemind_prod"
    POSTGRES_HOST: str = "postgres"
    POSTGRES_PORT: int = 5432

    # Redis Coordinates
    REDIS_HOST: str = "redis"
    REDIS_PORT: int = 6379

    @property
    def database_url(self) -> str:
        return f"postgresql+asyncpg://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@{self.POSTGRES_HOST}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"

settings = Settings()
