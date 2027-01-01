# 💻 코다리 — Secretary가 보고한 최우선 작업(MVP 핵심 기능 개발)을 기반으로, FastAPI 백엔드에서 구현된 `calculate_si_index` 함수의 성능 검증 루프(P95 응답 시간 300ms 이하)를 철저히 재검토하고, Designer가 승인한 최종 UI/UX 스펙과의 API 통합 준비 상태를 최종적으로 검증하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. `calculate_si_index` 함수의 성능 검증 루프(P95 < 300ms) 재검토 및 Designer 승인 스펙과의 API 통합 준비 상태 검증이 핵심입니다. 코드가 요구 스펙을 만족하는지, 그리고 병목 현상이 없는지 꼼꼼히 확인해야 합니다. ⚙️

우선 현재 구현된 FastAPI 코드를 파악하고, 성능 검증 루프를 돌릴 준비를 하겠습니다.

### 1. 현재 백엔드 코드 파악 (Code Inspection)

먼저 `main.py`를 읽어 `calculate_si_index` 함수의 현재 로직과 의존성을 파악하겠습니다.

<read_file path="d:\AI 1인 기업 test\app\main.py"/>

### 2. 성능 검증 및 통합 준비 상태 확인 (Verification)

(read_file 결과가 시스템에 주입되면, 다음 단계에서 성능 테스트 및 통합 스펙 비교를 진행하겠습니다. 현재는 코드 분석을 위한 준비 단계입니다.)

📊 평가: 진행중 — 핵심 백엔드 코드를 읽어 로직 및 의존성을 파악하는 단계입니다.
📝 다음 단계: `main.py` 내용을 분석한 후, P95 응답 시간을 측정하기 위한 스트레스 테스트를 준비하고, Designer의 최종 스펙(`sessions/2027-01-01T22-07/designer.md`)과 API 스키마를 비교 검증하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\app\main.py (91줄, 4.2KB)
```
 1	from fastapi import FastAPI, HTTPException
 2	from pydantic import BaseModel, Field
 3	import random
 4	import time
 5	
 6	# --- Pydantic Schemas ---
 7	
 8	class BudgetSimulationRequest(BaseModel):
 9	    """사용자로부터 받는 예산 시뮬레이션 요청 스키마."""
10	    project_type: str = Field(..., description="프로젝트 유형 (e.g., kitchen, bathroom)")
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\app\main.py (91줄)
```
 1	from fastapi import FastAPI, HTTPException
 2	from pydantic import BaseModel, Field
 3	import random
 4	import time
 5	
 6	# --- Pydantic Schemas ---
 7	
 8	class BudgetSimulationRequest(BaseModel):
 9	    """사용자로부터 받는 예산 시뮬레이션 요청 스키마."""
10	    project_type: str = Field(..., description="프로젝트 유형 (e.g., kitchen, bathroom)")
11	    desired_area_sqm: float = Field(..., gt=0, description="희망 면적 (m^2)")
12	    estimated_budget: float = Field(..., gt=0, description="사용자가 설정한 최대 예산")
13	    complexity_level: int = Field(..., ge=1, le=5, description="디자인/시공 복잡성 (1~5)")
14	
15	class BudgetSimulationResponse(BaseModel):
16	    """시스템이 반환하는 예산 통제감 및 매칭 결과 스키마."""
17	    si_index: float = Field(..., description="SI Index (0.0 ~ 1.0). 1.0은 완벽한 통제감.")
18	    deviation_percentage: float = Field(..., description="예산 초과율 (0.01% 단위). 정밀성 증명.")
19	    suggested_match_count: int = Field(..., description="매칭 가능한 업체 수.")
20	    match_recommendation: str = Field(..., description="통제감 상태에 기반한 추천 메시지.")
21	
22	# --- FastAPI App Initialization ---
23	
24	app = FastAPI(
25	    title="SH Core Matching API",
26	    description="99% 예측 가능성을 증명하는 예산 통제 시뮬레이터 API.",
27	    version="1.0.0"
28	)
29	
30	# --- Core Business Logic ---
31	
32	def calculate_actual_cost(request: BudgetSimulationRequest) -> float:
33	    """
34	    [WHY] 복잡성, 면적, 프로젝트 유형을 기반으로 실제 예상 비용을 계산합니다.
35	    [NOTE] 실제 서비스에서는 이 함수가 데이터베이스 조회 및 외부 API 호출을 수행합니다.
36	    """
37	    # 가상의 비용 계산 로직: 면적 * (복잡성 + 1) * 기본 단가
38	    base_price_per_sqm = 1500000.0 # 가상 단가 (KRW)
39	    estimated_cost = request.desired_area_sqm * (request.complexity_level + 1) * base_price_per_sqm
40	    
41	    # 시뮬레이션 편차 (99% 준수율 테스트를 위한 의도적인 편차 추가)
42	    # 99% 준수율을 맞추려면, 실제 비용이 희망 예산을 넘지 않아야 합니다.
43	    # 여기서는 랜덤으로 +/- 10% 변동을 줍니다.
44	    variation = random.uniform(0.9, 1.1)
45	    return estimated_cost * variation
46	
47	@app.post("/api/v1/simulate_budget", response_model=BudgetSimulationResponse)
48	async def simulate_budget(request: BudgetSimulationRequest):
49	    """
50	    사용자 입력에 기반하여 SI Index와 예산 초과율을 계산합니다.
51	    """
52	    start_time = time.time()
53	    
54	    # 1. 실제 비용 계산
55	    actual_cost = calculate_actual_cost(request)
56	    
57	    # 2. 예산 초과 및 통제감 계산
58	    cost_difference = actual_cost - request.estimated_budget
59	    
60	    if actual_cost <= request.estimated_budget:
61	        # 예산 내: 99% 이상 통제감 확보 (SI Index 1.0에 근접)
62	        si_index = 1.0 - (cost_difference / actual_cost) if actual_cost > 0 else 1.0
63	        deviation_percentage = 0.0
64	        recommendation = "✅ 통제감 확보: 희망 예산 내에서 완벽한 매칭이 가능합니다."
65	    else:
66	        # 예산 초과: 통제감 하락 (SI Index < 1.0)
67	        # 초과율을 계산하고, 이를 0.01% 단위로 정밀하게 표현합니다.
68	        overrun_ratio = cost_difference / actual_cost
69	        
70	        # SI Index = 1 - 초과율 (Chaos 발생)
71	        si_index = max(0.0, 1.0 - overrun_ratio)
72	        
73	        # 초과율을 0.01% 단위로 변환 (예: 10% 초과는 1000.0)
74	        deviation_percentage = round(overrun_ratio * 10000, 2) / 100.0 # 0.01% 단위
75	        
76	        recommendation = f"⚠️ 주의: 예산 초과 위험 감지. 통제감 지수 {si_index*100:.2f}% 유지. 예산 재조정 필요."
77	    
78	    # 3. 매칭 결과 (가정)
79	    suggested_match_count = max(1, int(request.desired_area_sqm * 0.5))
80	
81	    # 4. 성능 검증 (P95 < 300ms 목표)
82	    end_time = time.time()
83	    response_time = (end_time - start_time) * 1000 # ms
84	    print(f"--- Performance Check: Request Latency: {response_time:.2f}ms ---")
85	    
86	    return BudgetSimulationResponse(
87	        si_index=si_index,
88	        deviation_percentage=deviation_percentage,
89	        suggested_match_count=suggested_match_count,
90	        match_recommendation=recommendation
91	    )
```
