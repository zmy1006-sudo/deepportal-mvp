import asyncio
from typing import Dict, List, Any
from app.utils.clients import create_clients

async def parallel_call_all_models(prompt: str, api_keys: Dict[str, str]) -> Dict[str, str]:
    """并行调用所有模型"""
    clients = await create_clients(api_keys)
    
    async def call_model(model_name: str, client):
        try:
            return model_name, await client.generate(model_name, prompt)
        except Exception as e:
            return model_name, f"Error: {str(e)}"
    
    tasks = []
    for model_name, client in clients.items():
        tasks.append(call_model(model_name, client))
    
    results = await asyncio.gather(*tasks)
    
    # 关闭所有客户端
    close_tasks = [client.close() for client in clients.values()]
    await asyncio.gather(*close_tasks)
    
    # 整理结果
    return {model_name: response for model_name, response in results}

async def get_model_responses(prompt: str, api_keys: Dict[str, str]) -> Dict[str, Any]:
    """获取模型响应"""
    responses = await parallel_call_all_models(prompt, api_keys)
    
    return {
        "prompt": prompt,
        "responses": responses,
        "timestamp": asyncio.get_event_loop().time()
    }