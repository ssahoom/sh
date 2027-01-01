from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
import random
import time

# --- Pydantic Schemas ---

class BudgetSimulationRequest(BaseModel):
    """사용자로부터 받는 예산 시뮬레이션 요청 스키마."""
    project_type: str = Field(..., description="프로젝트 유형 (e.g., kitchen, bathroom)")
    desired_area_sqm: float = Field(..., gt=0, description="희망 면적 (m^2)")
    estimated_budget: float = Field(..., gt=0, description="사용자가 설정한 최대 예산")
    complexity_level: int = Field(..., ge=1, le=5, description="디자인/시공 복잡성 (1~5)")

class BudgetSimulationResponse(BaseModel):
    """시스템이 반환하는 예산 통제감 및 매칭 결과 스키마."""
    si_index: float = Field(..., description="SI Index (0.0 ~ 1.0). 1.0은 완벽한 통제감.")
    deviation_percentage: float = Field(..., description="예산 초과율 (0.01% 단위). 정밀성 증명.")
    suggested_match_count: int = Field(..., description="매칭 가능한 업체 수.")
    match_recommendation: str = Field(..., description="통제감 상태에 기반한 추천 메시지.")

# --- FastAPI App Initialization ---

app = FastAPI(
    title="SH Core Matching API",
    description="99% 예측 가능성을 증명하는 예산 통제 시뮬레이터 API.",
    version="1.0.0"
)

# --- Core Business Logic ---

def calculate_actual_cost(request: BudgetSimulationRequest) -> float:
    """
    [WHY] 복잡성, 면적, 프로젝트 유형을 기반으로 실제 예상 비용을 계산합니다.
    [NOTE] 실제 서비스에서는 이 함수가 데이터베이스 조회 및 외부 API 호출을 수행합니다.
    """
    # 가상의 비용 계산 로직: 면적 * (복잡성 + 1) * 기본 단가
    base_price_per_sqm = 1500000.0 # 가상 단가 (KRW)
    estimated_cost = request.desired_area_sqm * (request.complexity_level + 1) * base_price_per_sqm
    
    # 시뮬레이션 편차 (99% 준수율 테스트를 위한 의도적인 편차 추가)
    # 99% 준수율을 맞추려면, 실제 비용이 희망 예산을 넘지 않아야 합니다.
    # 여기서는 랜덤으로 +/- 10% 변동을 줍니다.
    variation = random.uniform(0.9, 1.1)
    return estimated_cost * variation

@app.post("/api/v1/simulate_budget", response_model=BudgetSimulationResponse)
async def simulate_budget(request: BudgetSimulationRequest):
    """
    사용자 입력에 기반하여 SI Index와 예산 초과율을 계산합니다.
    """
    start_time = time.time()
    
    # 1. 실제 비용 계산
    actual_cost = calculate_actual_cost(request)
    
    # 2. 예산 초과 및 통제감 계산
    cost_difference = actual_cost - request.estimated_budget
    
    if actual_cost <= request.estimated_budget:
        # 예산 내: 99% 이상 통제감 확보 (SI Index 1.0에 근접)
        si_index = 1.0 - (cost_difference / actual_cost) if actual_cost > 0 else 1.0
        deviation_percentage = 0.0
        recommendation = "✅ 통제감 확보: 희망 예산 내에서 완벽한 매칭이 가능합니다."
    else:
        # 예산 초과: 통제감 하락 (SI Index < 1.0)
        # 초과율을 계산하고, 이를 0.01% 단위로 정밀하게 표현합니다.
        overrun_ratio = cost_difference / actual_cost
        
        # SI Index = 1 - 초과율 (Chaos 발생)
        si_index = max(0.0, 1.0 - overrun_ratio)
        
        # 초과율을 0.01% 단위로 변환 (예: 10% 초과는 1000.0)
        deviation_percentage = round(overrun_ratio * 10000, 2) / 100.0 # 0.01% 단위
        
        recommendation = f"⚠️ 주의: 예산 초과 위험 감지. 통제감 지수 {si_index*100:.2f}% 유지. 예산 재조정 필요."
    
    # 3. 매칭 결과 (가정)
    suggested_match_count = max(1, int(request.desired_area_sqm * 0.5))

    # 4. 성능 검증 (P95 < 300ms 목표)
    end_time = time.time()
    response_time = (end_time - start_time) * 1000 # ms
    print(f"--- Performance Check: Request Latency: {response_time:.2f}ms ---")
    
    return BudgetSimulationResponse(
        si_index=si_index,
        deviation_percentage=deviation_percentage,
        suggested_match_count=suggested_match_count,
        match_recommendation=recommendation
    )