from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
import structlog

from app.services.recommendation_service import RecommendationService
from app.services.embedding_service import EmbeddingService

logger = structlog.get_logger()
router = APIRouter(tags=["recommendations"])


class RestaurantRecommendationRequest(BaseModel):
    user_id: str
    city_id: str
    lat: float
    lng: float
    limit: int = 10
    context: dict = {}


class ServiceRecommendationRequest(BaseModel):
    user_id: str
    city_id: str
    service_type: str  # transport | food | healthcare | tourism
    limit: int = 5


class RecommendationResponse(BaseModel):
    recommendations: list[dict]
    model_version: str
    inference_ms: float


@router.post("/restaurants", response_model=RecommendationResponse)
async def recommend_restaurants(
    request: RestaurantRecommendationRequest,
    rec_service: RecommendationService = Depends(RecommendationService.get_instance),
):
    try:
        result = await rec_service.get_restaurant_recommendations(
            user_id=request.user_id,
            city_id=request.city_id,
            lat=request.lat,
            lng=request.lng,
            limit=request.limit,
            context=request.context,
        )
        return result
    except Exception as e:
        logger.error("recommendation.failed", user_id=request.user_id, error=str(e))
        raise HTTPException(status_code=500, detail="Recommendation service unavailable")


@router.post("/services", response_model=RecommendationResponse)
async def recommend_services(
    request: ServiceRecommendationRequest,
    rec_service: RecommendationService = Depends(RecommendationService.get_instance),
):
    result = await rec_service.get_service_recommendations(
        user_id=request.user_id,
        city_id=request.city_id,
        service_type=request.service_type,
        limit=request.limit,
    )
    return result


@router.post("/embed")
async def embed_text(body: dict, emb_service: EmbeddingService = Depends(EmbeddingService.get_instance)):
    """Generate embedding for a text string (used for restaurant/product indexing)"""
    text = body.get("text", "")
    if not text:
        raise HTTPException(status_code=400, detail="text is required")
    embedding = await emb_service.embed(text)
    return {"embedding": embedding, "dimensions": len(embedding)}
