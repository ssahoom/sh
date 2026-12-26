from fastapi import FastAPI
from pydantic import BaseModel
from typing import Literal
import time

app = FastAPI(
    title="SH MVP Backend",
    description="Provides financial control status data for SI Index Gauge.",
    version="1.0.0"
)

# --- Data Model Definitions (Data Contract) ---
# SI Index Gauge 상태를 정의하는 Pydantic 모델.
# Chaos (불안)와 Clarity (통제) 상태를 명확히 구분합니다.
class SIIndexStatus(BaseModel):
    """SI Index Gauge의 현재 재정적 상태를 나타냅니다."""
    is_controlled: bool = True  # 예산 통제 상태 (True = Clarity, False = Chaos)
    control_percentage: float  # 실제 통제율 (0.00% ~ 100.00%)
    variance_rate: float  # 현재 예산 편차율 (예: 0.005% 또는 0.015%)
    status_label: Literal["Clarity", "Chaos"] # 시각적 상태 레이블
    timestamp: float = time.time()

# --- Core Logic Simulation ---
def calculate_si_index_status(actual_variance: float) -> SIIndexStatus:
    """
    핵심 로직: 예산 편차율을 기준으로 통제 상태를 판단합니다.
    SH의 USP는 '예산 초과 확률 0.01% 통제'입니다.
    """
    TARGET_MAX_VARIANCE = 0.01  # 0.01%
    
    if actual_variance <= TARGET_MAX_VARIANCE:
        # 통제 상태 (Clarity - Sage Green)
        return SIIndexStatus(
            is_controlled=True,
            control_percentage=100.0 - (actual_variance * 100), # 예시 계산
            variance_rate=actual_variance,
            status_label="Clarity"
        )
    else:
        # 불안정 상태 (Chaos - Terracotta Red)
        return SIIndexStatus(
            is_controlled=False,
            control_percentage=100.0 - (actual_variance * 100),
            variance_rate=actual_variance,
            status_label="Chaos"
        )

# --- API Endpoint ---
@app.get("/api/si-index-status", response_model=SIIndexStatus)
async def get_si_index_status():
    """
    SI Index Gauge의 실시간 상태 데이터를 반환합니다.
    현재는 테스트 데이터로 0.005% 통제율을 시뮬레이션합니다.
    실제 환경에서는 데이터 소스(DB/Stream)에서 이 값을 받아와야 합니다.
    """
    # 🧪 테스트 데이터: 0.005% 편차율 (Clarity 상태)
    test_variance = 0.005 
    
    # 🚨 검증: 만약 0.015%를 넣으면 Chaos 상태가 나오는지 확인
    # test_variance = 0.015 
    
    return calculate_si_index_status(test_variance)

# --- Self-Validation Hook (Optional but good practice) ---
@app.get("/health")
async def health_check():
    return {"status": "OK", "message": "Backend running successfully"}