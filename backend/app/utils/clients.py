import httpx
from typing import Dict, Any

class LLMClient:
    def __init__(self, api_key: str, base_url: str):
        self.api_key = api_key
        self.base_url = base_url
        self.client = httpx.AsyncClient()
    
    async def close(self):
        await self.client.aclose()
    
    async def generate(self, model: str, prompt: str) -> str:
        # 这里实现具体的API调用逻辑
        # 由于是模拟，返回模拟数据
        return f"{model} response to: {prompt}"

async def create_clients(api_keys: Dict[str, str]) -> Dict[str, LLMClient]:
    clients = {}
    
    # 阿里百炼模型
    if api_keys.get("alibaba_bailian"):
        clients["qwen"] = LLMClient(
            api_key=api_keys["alibaba_bailian"],
            base_url="https://bailian.console.aliyun.com/api"
        )
        clients["deepseek"] = LLMClient(
            api_key=api_keys["alibaba_bailian"],
            base_url="https://bailian.console.aliyun.com/api"
        )
        clients["kimi"] = LLMClient(
            api_key=api_keys["alibaba_bailian"],
            base_url="https://bailian.console.aliyun.com/api"
        )
    
    # 火山方舟模型
    if api_keys.get("volc_ark"):
        clients["doubao"] = LLMClient(
            api_key=api_keys["volc_ark"],
            base_url="https://console.volcengine.com/ark/api"
        )
    
    return clients