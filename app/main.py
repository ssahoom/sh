# app/main.py
from fastapi import FastAPI, HTTPException
from app.budget_controller import FinancialData, VarianceStatus, calculate_variance_and_status
from pydantic import BaseModel

# 💻 코다리: 서비스 시작.
app = FastAPI(
    title="SH Budget Control API",
    description="MVP Core Logic API for SI Index Gauge",
    version="0.1.0"
)

class VarianceResponse(BaseModel):
    """
    API 응답 모델.
    """
    status: VarianceStatus

@app.post("/api/v1/budget/variance", response_model=VarianceResponse)
async def get_budget_variance(data: FinancialData):
    """
    재정 데이터의 편차율을 계산하고 통제 상태를 반환합니다.
    P95 응답 시간 300ms 미만을 목표로 설계되었습니다.
    """
    try:
        status = calculate_variance_and_status(data)
        return {"status": status}
    except Exception as e:
        # 외부 입력에 대한 가드 (Root Cause 숨기지 않음)
        raise HTTPException(status_code=500, detail=f"Internal calculation error: {e}")

@app.get("/health")
async def health_check():
    """
    서비스 상태 확인 엔드포인트.
    """
    return {"status": "ok", "service": "SH Budget Control"}