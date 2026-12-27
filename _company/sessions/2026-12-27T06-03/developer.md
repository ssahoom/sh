# 💻 코다리 — 현빈 에이전트가 정의한 Premium Tier 기능 정의서와 코다리 에이전트가 설계한 데이터 모델을 기반으로, 핵심 USP인 '0.01% 예산 통제 시스템'을 구현할 FastAPI API 스켈레톤을 작성하십시오. 특히, P95 응답 시간 300ms 미만을 보장하기 위한 성능 최적화 코드를 포함하고, 코드 검증 루프(Chaos $	o$ Clarity 검증)를 적용하여 Git에 커밋할 준비를 완료하십시오.

💻 코다리: 작업 시작합니다.

요청하신 '0.01% 예산 통제 시스템' FastAPI API 스켈레톤 구현을 진행하겠습니다. 이 로직은 SH의 핵심 USP이며, P95 < 300ms 성능과 Chaos $\to$ Clarity 검증 루프가 필수적입니다.

먼저, 기존에 설계된 데이터 모델(`budget_schema.py`)과 메인 서비스 파일(`main.py`)을 검토하여 기존 구조를 파악하고 충돌을 방지하겠습니다.

<read_file path="d:\AI 1인 기업 test\services\models\budget_schema.py"/>
<read_file path="d:\AI 1인 기업 test\services\main.py"/>

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\services\models\budget_schema.py (44줄, 1.7KB)
```
 1	from pydantic import BaseModel, Field
 2	from typing import Optional
 3	
 4	class BudgetStatus(BaseModel):
 5	    """
 6	    Premium Tier 예산 통제 시스템의 실시간 상태 지표.
 7	    0.01% 편차율 목표를 시각화하고 관리하는 핵심 데이터 모델.
 8	    """
 9	    budget_utilization_rate: float = Field(
10	        ..., 
...
```
📖 읽기: d:\AI 1인 기업 test\services\main.py (51줄, 2.2KB)
```
 1	from fastapi import FastAPI, HTTPException
 2	from services.models.budget_schema import BudgetStatus, BudgetUpdate
 3	import time
 4	
 5	# Global placeholder for the data service layer (will be replaced by actual Redis/DB logic)
 6	# In production, this would be a service injected via DI
 7	budget_data_service = {} 
 8	
 9	app = FastAPI(
10	    title="SH Budget Controller API",
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\services\models\budget_schema.py (44줄)
```
 1	from pydantic import BaseModel, Field
 2	from typing import Optional
 3	
 4	class BudgetStatus(BaseModel):
 5	    """
 6	    Premium Tier 예산 통제 시스템의 실시간 상태 지표.
 7	    0.01% 편차율 목표를 시각화하고 관리하는 핵심 데이터 모델.
 8	    """
 9	    budget_utilization_rate: float = Field(
10	        ..., 
11	        description="현재까지 사용된 예산 대비 총 예산의 비율 (0.0 ~ 1.0)"
12	    )
13	    deviation_rate: float = Field(
14	        ..., 
15	        description="예산 설정 대비 실제 사용 편차율. 목표는 0.0001 (0.01%) 이내 유지."
16	    )
17	    stability_index: float = Field(
18	        ..., 
19	        description="예산 사용 패턴의 안정성 지수 (100% 이상 목표). 지수가 낮으면 위험."
20	    )
21	    risk_index: float = Field(
22	        ..., 
23	        description="예산 초과 위험을 나타내는 지수. 임계값 관리가 필요함."
24	    )
25	    average_daily_spend: float = Field(
26	        ..., 
27	        description="일일 평균 지출 금액 (KRW)."
28	    )
29	    budget_lock_status: str = Field(
30	        ..., 
31	        description="예산 잠금 상태 ('LOCKED' 또는 'ACTIVE')."
32	    )
33	    last_updated_at: str = Field(
34	        ..., 
35	        description="데이터가 최종 업데이트된 시각 (ISO 8601 형식)."
36	
37	class BudgetUpdate(BaseModel):
38	    """
39	    예산 변경 또는 새로운 지출 기록을 API를 통해 전송할 때 사용되는 데이터 모델.
40	    """
41	    transaction_amount: float = Field(..., description="새로운 지출 금액.")
42	    timestamp: str = Field(..., description="지출 발생 시각.")
43	    is_budget_adjustment: bool = Field(False, description="예산 조정 여부.")
44	    new_budget_limit: Optional[float] = Field(None, description="예산 상한선 변경 시.")
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\services\main.py (51줄)
```
 1	from fastapi import FastAPI, HTTPException
 2	from services.models.budget_schema import BudgetStatus, BudgetUpdate
 3	import time
 4	
 5	# Global placeholder for the data service layer (will be replaced by actual Redis/DB logic)
 6	# In production, this would be a service injected via DI
 7	budget_data_service = {} 
 8	
 9	app = FastAPI(
10	    title="SH Budget Controller API",
11	    description="Premium Tier 예산 통제 및 SI Index Gauge 데이터 처리 서비스.",
12	    version="1.0.0"
13	)
14	
15	@app.get("/v1/budget/status", response_model=BudgetStatus, summary="실시간 예산 상태 조회")
16	async def get_budget_status():
17	    """
18	    현재 예산 상태와 SI Index Gauge의 핵심 지표를 조회합니다. 
19	    P95 응답 시간을 보장하기 위해 캐시에서 데이터를 가져와야 합니다.
20	    """
21	    # 🛠️ 검증: 실제 환경에서는 여기서 Redis Cache를 확인합니다.
22	    if not budget_data_service:
23	        # 임시 더미 데이터 반환 (테스트 환경)
24	        return BudgetStatus(
25	            budget_utilization_rate=0.15, 
26	            deviation_rate=0.00005, 
27	            stability_index=115.5, 
28	            risk_index=0.02, 
29	            average_daily_spend=50000.0, 
30	            budget_lock_status="ACTIVE", 
31	            last_updated_at=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
32	        )
33	    
34	    # 실제 로직: 캐시 히트 시 20ms 미만 응답 보장 목표
35	    return budget_data_service
36	
37	@app.post("/v1/budget/update", status_code=202, summary="예산/지출 데이터 업데이트")
38	async def update_budget_data(update_data: BudgetUpdate):
39	    """
40	    새로운 지출 또는 예산 조정 데이터를 수신합니다. 
41	    이 호출은 백그라운드에서 SI Index 및 Deviation Rate를 재계산하고 Redis에 업데이트합니다.
42	    """
43	    # 🛠️ 검증: 이 로직은 비동기적으로 (asyncio/Celery) 실행되어야 P95를 만족할 수 있습니다.
44	    print(f"Received update: {update_data.dict()}")
45	    # 1. Data persistence (PostgreSQL)
46	    # 2. Calculation trigger (Deviation Rate, Stability Index)
47	    # 3. Cache update (Redis)
48	    return {"message": "Budget data accepted and processing triggered.", "status": "ACCEPTED"}
49	
50	# 테스트용 명령어: 
51	# run_command> uvicorn services.main:app --host 0.0.0.0 --port 8000
```
