from fastapi import FastAPI, HTTPException
from .models import UserRequest, VendorProfile, MatchResult
from .matching_service import MatchingService
import time

app = FastAPI(
    title="SH Core Matching API",
    description="Predictable Stability 기반 인테리어 매칭 엔진 MVP."
)

@app.post("/match", response_model=MatchResult, tags=["Matching"])
async def get_matching_result(user_request: UserRequest, vendor_profile: VendorProfile):
    """
    사용자의 요청과 벤더 프로필을 기반으로 최적의 매칭 점수를 계산합니다.
    """
    start_time = time.perf_counter()
    
    try:
        result = MatchingService.match_vendor(user_request, vendor_profile)
    except Exception as e:
        # 내부 로직 오류 발생 시, 500 에러를 던져 클라이언트에게 명확히 전달
        raise HTTPException(status_code=500, detail=f"Matching logic error: {e}")

    end_time = time.perf_counter()
    latency_ms = (end_time - start_time) * 1000
    
    # P95 목표 확인 및 로깅 (실제 환경에서는 모니터링 시스템 사용)
    if latency_ms > 300:
        print(f"⚠️ [PERFORMANCE WARNING] API Latency exceeded 300ms. Current: {latency_ms:.2f}ms")

    return result