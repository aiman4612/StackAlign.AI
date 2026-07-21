# Backend/APP/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict
import os

class Settings(BaseSettings):
    # App Identification Tokens
    ADZUNA_APP_ID: str
    ADZUNA_APP_KEY: str
    
    # Core Multi-Agent Model Key
    GROQ_API_KEY: str

    # Automatically loads matching variable parameters directly from your root .env
    model_config = SettingsConfigDict(
        env_file=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), ".env"),
        env_file_encoding="utf-8",
        extra="ignore" # Safely ignores any extra unmapped variables left over in your environment file
    )

settings = Settings()