import time
import hashlib
import json
from typing import Optional
import redis.asyncio as aioredis
import numpy as np
from openai import AsyncOpenAI
import structlog

from app.config import settings

logger = structlog.get_logger()


class EmbeddingService:
    _instance: Optional["EmbeddingService"] = None

    def __init__(self):
        self.client = AsyncOpenAI(api_key=settings.openai_api_key)
        self.model = settings.openai_embedding_model
        self.redis: Optional[aioredis.Redis] = None

    @classmethod
    async def get_instance(cls) -> "EmbeddingService":
        if cls._instance is None:
            cls._instance = EmbeddingService()
            cls._instance.redis = await aioredis.from_url(settings.redis_url)
        return cls._instance

    async def embed(self, text: str) -> list[float]:
        cache_key = f"embedding:{hashlib.md5(text.encode()).hexdigest()}"

        if self.redis:
            cached = await self.redis.get(cache_key)
            if cached:
                return json.loads(cached)

        start = time.time()
        response = await self.client.embeddings.create(
            model=self.model,
            input=text,
            dimensions=settings.vector_dimensions,
        )
        latency_ms = (time.time() - start) * 1000

        embedding = response.data[0].embedding
        logger.info("embedding.generated", latency_ms=round(latency_ms, 2))

        if self.redis:
            await self.redis.setex(cache_key, 3600, json.dumps(embedding))

        return embedding

    async def embed_batch(self, texts: list[str]) -> list[list[float]]:
        response = await self.client.embeddings.create(
            model=self.model,
            input=texts,
            dimensions=settings.vector_dimensions,
        )
        return [item.embedding for item in response.data]

    def cosine_similarity(self, a: list[float], b: list[float]) -> float:
        a_arr = np.array(a)
        b_arr = np.array(b)
        return float(np.dot(a_arr, b_arr) / (np.linalg.norm(a_arr) * np.linalg.norm(b_arr)))
