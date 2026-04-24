from fastapi import APIRouter, HTTPException, Header
from typing import Dict, Any
from app.services.llm_router import get_model_responses
from app.utils.cache import CacheManager
from app.config import settings

router = APIRouter()
cache_manager = CacheManager(settings.REDIS_URL)

@router.post("/parallel")
async def chat_parallel(
    prompt: str,
    alibaba_bailian_api_key: str = Header(None, alias="X-Alibaba-Bailian-API-Key"),
    volc_ark_api_key: str = Header(None, alias="X-Volc-Ark-API-Key")
) -> Dict[str, Any]:
    """并行调用多个模型"""
    # 验证API密钥
    if not alibaba_bailian_api_key and not volc_ark_api_key:
        raise HTTPException(status_code=401, detail="Missing API keys")
    
    # 构建API密钥字典
    api_keys = {}
    if alibaba_bailian_api_key:
        api_keys["alibaba_bailian"] = alibaba_bailian_api_key
    if volc_ark_api_key:
        api_keys["volc_ark"] = volc_ark_api_key
    
    # 检查缓存
    cache_key = f"chat:{prompt}:{hash(str(api_keys))}"
    cached_result = cache_manager.get(cache_key)
    if cached_result:
        return cached_result
    
    # 调用模型
    result = await get_model_responses(prompt, api_keys)
    
    # 缓存结果
    cache_manager.set(cache_key, result)
    
    return result