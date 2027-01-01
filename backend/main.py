from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import math

# --- 데이터 모델 정의 ---
# Pydantic을 사용하여 API 요청 및 응답의 데이터 구조를 엄격하게 정의합니다.
class BudgetSimulationRequest(BaseModel):
    """예산 시뮬레이션 요청 바디"""
    project_name: str
    target_budget: float  # 목표 예산 (Input)
    estimated_cost: float # 예상되는 최종 비용 (Input)
    risk_variance_factor: float = 0.05 # 프로젝트의 내재적 위험 변동 계수 (5% 기본값)

class BudgetSimulationResponse(BaseModel):
    """SI Index 시뮬레이션 결과"""
    project_name: str
    si_index: float # 안정성 지수 (0.0 ~ 1.0)
    is_compliant: bool # 99% 준수율(0.99) 임계값 충족 여부
    message: str

app = FastAPI(
    title="SH Core Matching API",
    description="예산 통제 및 안정성 지수(SI Index) 계산 엔진"
)

# --- 핵심 비즈니스 로직 ---
def calculate_si_index(target_budget: float, estimated_cost: float, variance_factor: float) -> float:
    """
    예산 통제 로직을 기반으로 SI Index를 계산합니다.
    SI Index는 1.0에 가까울수록 재정적 통제감이 높음을 의미합니다.
    
    Chaos -> Clarity로의 전환을 정량적으로 구현합니다.
    
    Args:
        target_budget: 목표 예산.
        estimated_cost: 예상 비용.
        variance_factor: 내재적 위험 변동 계수.
        
    Returns:
        SI Index 값 (0.0 ~ 1.0).
    """
    if target_budget <= 0:
        # 예산이 0이거나 음수인 경우, 계산 불가로 처리하고 극도의 불안정성(Chaos)을 부여합니다.
        return 0.0

    # 1. 예산 초과/절감 비율 계산
    cost_deviation_ratio = abs(estimated_cost - target_budget) / target_budget
    
    # 2. 내재적 위험(Variance)을 반영하여 실제 불안정성(Chaos)을 증폭시킵니다.
    # (예상치 못한 변동성으로 인한 리스크)
    weighted_instability = cost_deviation_ratio * (1 + variance_factor)
    
    # 3. SI Index 계산: 1.0 (완벽한 통제)에서 불안정성을 뺍니다.
    si_index = 1.0 - weighted_instability
    
    # SI Index가 0 미만이 되지 않도록 클램핑합니다.
    return max(0.0, si_index)


# --- API 엔드포인트 ---
@app.post("/api/v1/simulation/si_index", response_model=BudgetSimulationResponse)
async def get_si_index(request: BudgetSimulationRequest):
    """
    특정 프로젝트의 예산 시뮬레이션 결과를 받아 SI Index를 반환합니다.
    """
    
    si_index = calculate_si_index(
        request.target_budget, 
        request.estimated_cost, 
        request.risk_variance_factor
    )
    
    # 핵심 가치 검증: 99% 준수율 (SI Index >= 0.99)
    threshold = 0.99
    is_compliant = si_index >= threshold
    
    if si_index < 0.1:
        # SI Index가 극도로 낮을 경우, 시스템적 오류 또는 극심한 위험을 알립니다.
        raise HTTPException(status_code=400, detail="Critical Risk: SI Index is below minimum threshold (0.1). Simulation aborted.")
    
    message = "Clarity achieved" if is_compliant else "Caution: Risk detected, monitor deviation."
    
    return BudgetSimulationResponse(
        project_name=request.project_name,
        si_index=round(si_index, 4),
        is_compliant=is_compliant,
        message=message
    )

# --- 자기 검증 루프 실행 ---
# 이 코드가 제대로 동작하는지 확인하기 위한 간단한 실행 명령어입니다.
# 실제 서비스 환경에서는 테스트 코드를 사용해야 하지만, MVP 검증을 위해 uvicorn을 사용합니다.

print("✅ FastAPI Core API (SI Index Calculation) 구현 완료.")
print("🔧 다음 단계는 이 API가 예상대로 작동하는지 테스트하는 것입니다.")