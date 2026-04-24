import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    # 数据库配置
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite+aiosqlite:///./deepportal.db")
    
    # Redis配置
    REDIS_URL: str = os.getenv("REDIS_URL", "redis://redis:6379/0")
    
    # API配置
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "DeepPortal"
    
    # 模型API配置
    ALIBABA_BAILIAN_BASE_URL: str = "https://bailian.console.aliyun.com/api"
    VOLC_ARK_BASE_URL: str = "https://console.volcengine.com/ark/api"
    
    class Config:
        case_sensitive = True

settings = Settings()