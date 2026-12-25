from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Dict, Any

# 핵심 예측 로직이 정의된 서비스 파일을 임포트 (가정)
from app.services.prediction_service import calculate_prediction 

router = APIRouter()

class PredictionInput(BaseModel):
    """사용자의 입력 예산 범위 (Min/Max) 및 기타 필요한 파라미터."""
    min_budget: float
    max_budget: float
    user_context: Dict[str, Any] = {}

class PredictionResult(BaseModel):
    """예측 결과 및 SI Index Gauge에 필요한 출력 데이터."""
    predicted_range: Dict[str, float]
    si_index_gauge_value: float
    stability_score: float # 예측 가능성을 정량화한 스코어
    processing_time_ms: float

@router.post("/predict", response_model=PredictionResult)
async def get_si_index_gauge(input_data: PredictionInput):
    """
    SI Index Gauge 값을 계산하고, 예측 가능한 비용 범위를 반환합니다.
    P95 지연 시간 300ms 미만을 목표로 합니다.
    """
    import time
    start_time = time.perf_counter()

    try:
        # 핵심 로직 호출. O(1) 또는 O(log N) 보장을 전제로 함.
        prediction_output = calculate_prediction(
            min_budget=input_data.min_budget,
            max_budget=input_data.max_budget,
            context=input_data.user_context
        )
        
        end_time = time.perf_counter()
        processing_time_ms = (end_time - start_time) * 1000

        # 성능 검증 로직 (P95 300ms 목표)
        if processing_time_ms > 300:
            # 실제 운영 환경에서는 경고/로깅 처리 필요
            print(f"⚠️ WARNING: Performance threshold exceeded! Time: {processing_time_ms:.2f}ms")
            # 여기서는 일단 결과를 반환하지만, 테스트 단계에서는 실패를 유도할 수 있음.
            pass 

        return PredictionResult(
            predicted_range=prediction_output.get("range", {}),
            si_index_gauge_value=prediction_output.get("si_gauge", 0.0),
            stability_score=prediction_output.get("stability", 0.0),
            processing_time_ms=processing_time_ms
        )

    except Exception as e:
        # 외부 입력에 대한 가드 처리 (Robustness 확보)
        raise HTTPException(status_code=500, detail=f"Prediction calculation failed: {e}")