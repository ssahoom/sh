from fastapi import FastAPI, HTTPException
from services.models.budget_schema import BudgetStatus, BudgetUpdate
import time

# Global placeholder for the data service layer (will be replaced by actual Redis/DB logic)
# In production, this would be a service injected via DI
budget_data_service = {} 

app = FastAPI(
    title="SH Budget Controller API",
    description="Premium Tier 예산 통제 및 SI Index Gauge 데이터 처리 서비스.",
    version="1.0.0"
)

@app.get("/v1/budget/status", response_model=BudgetStatus, summary="실시간 예산 상태 조회")
async def get_budget_status():
    """
    현재 예산 상태와 SI Index Gauge의 핵심 지표를 조회합니다. 
    P95 응답 시간을 보장하기 위해 캐시에서 데이터를 가져와야 합니다.
    """
    # 🛠️ 검증: 실제 환경에서는 여기서 Redis Cache를 확인합니다.
    if not budget_data_service:
        # 임시 더미 데이터 반환 (테스트 환경)
        return BudgetStatus(
            budget_utilization_rate=0.15, 
            deviation_rate=0.00005, 
            stability_index=115.5, 
            risk_index=0.02, 
            average_daily_spend=50000.0, 
            budget_lock_status="ACTIVE", 
            last_updated_at=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
        )
    
    # 실제 로직: 캐시 히트 시 20ms 미만 응답 보장 목표
    return budget_data_service

@app.post("/v1/budget/update", status_code=202, summary="예산/지출 데이터 업데이트")
async def update_budget_data(update_data: BudgetUpdate):
    """
    새로운 지출 또는 예산 조정 데이터를 수신합니다. 
    이 호출은 백그라운드에서 SI Index 및 Deviation Rate를 재계산하고 Redis에 업데이트합니다.
    """
    # 🛠️ 검증: 이 로직은 비동기적으로 (asyncio/Celery) 실행되어야 P95를 만족할 수 있습니다.
    print(f"Received update: {update_data.dict()}")
    # 1. Data persistence (PostgreSQL)
    # 2. Calculation trigger (Deviation Rate, Stability Index)
    # 3. Cache update (Redis)
    return {"message": "Budget data accepted and processing triggered.", "status": "ACCEPTED"}

# 테스트용 명령어: 
# run_command> uvicorn services.main:app --host 0.0.0.0 --port 8000