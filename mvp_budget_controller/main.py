from fastapi import FastAPI
from pydantic import BaseModel
from budget_service import RenovationInputs, calculate_budget_variance
import time

app = FastAPI(title="SH Budget Controller MVP")

class BudgetRequest(BaseModel):
    # FastAPI가 Pydantic 모델을 사용하여 데이터를 받도록 정의
    material_cost_range: Tuple[int, int]
    labor_cost_range: Tuple[int, int]
    contingency_cost_range: Tuple[int, int]
    target_budget: int

@app.post("/api/v1/check_budget_control")
async def check_budget_control(request: BudgetRequest):
    """
    요청받은 변동성 항목을 기반으로 1.01% 예산 통제 여부를 검증한다.
    """
    inputs = RenovationInputs(
        material_cost_range=request.material_cost_range,
        labor_cost_range=request.labor_cost_range,
        contingency_cost_range=request.contingency_cost_range
    )
    
    # 순수 비즈니스 로직 호출 (I/O 블로킹 최소화)
    variance, status = calculate_budget_variance(inputs, request.target_budget)
    
    # 응답 시간을 측정하는 로직은 테스트 스크립트에서 처리하며, 여기서는 순수 로직만 반환
    return {
        "target_budget": request.target_budget,
        "variance_percentage": round(variance, 2),
        "status": status
    }