from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import structlog

from app.routes.recommendations import router as recommendations_router
from app.services.model_loader import ModelLoader
from app.config import settings

logger = structlog.get_logger()


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("recommendation_engine.starting", version="1.0.0")
    await ModelLoader.initialize()
    logger.info("recommendation_engine.ready")
    yield
    logger.info("recommendation_engine.shutting_down")
    await ModelLoader.cleanup()


app = FastAPI(
    title="AOneAll Recommendation Engine",
    description="AI-powered recommendations for city services",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(recommendations_router, prefix="/api/v1/recommend")


@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "service": "recommendation-engine",
        "version": "1.0.0",
    }
