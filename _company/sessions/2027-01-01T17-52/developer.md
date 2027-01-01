# 💻 코다리 — FastAPI 백엔드에서 구현된 `calculate_si_index` 함수를 최종적으로 완성하고, P95 응답 시간이 300ms 이하로 유지되는지 성능 검증 루프를 통해 철저히 테스트하십시오. (최소 기능 단위의 버그 및 로직 오류 검증 포함)

💻 코다리: 작업 시작합니다.

지시 내용 확인했습니다. `calculate_si_index` 함수를 최종 완성하고, P95 응답 시간 300ms 이하를 성능 검증 루프를 통해 철저히 테스트하는 것이 목표입니다. 시니어 엔지니어로서, 단순 버그 수정이 아니라 이 코드가 비즈니스 핵심 가치인 '정량적 통제감'을 지연 없이 제공하는지 검증하는 것이 가장 중요합니다. ⚙️

우선, 현재 FastAPI 백엔드 구조와 `calculate_si_index`의 현황을 파악하겠습니다.

<read_file path="d:\AI 1인 기업 test\backend\main.py"/>
📊 평가: 진행중 — 핵심 로직의 현재 상태를 파악하고 성능 검증을 위한 기반을 마련하는 중입니다.
📝 다음 단계: `main.py` 파일 내용을 분석하여 `calculate_si_index`의 구현 상태를 확인하고, 필요한 로직 보강 및 테스트 코드를 작성합니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\backend\main.py (95줄, 3.8KB)
```
 1	from fastapi import FastAPI, HTTPException
 2	from pydantic import BaseModel
 3	import math
 4	
 5	# --- 데이터 모델 정의 ---
 6	# Pydantic을 사용하여 API 요청 및 응답의 데이터 구조를 엄격하게 정의합니다.
 7	class BudgetSimulationRequest(BaseModel):
 8	    """예산 시뮬레이션 요청 바디"""
 9	    project_name: str
10	    target_budget: float  # 목표 예산 (Input)
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\backend\main.py (95줄)
```
 1	from fastapi import FastAPI, HTTPException
 2	from pydantic import BaseModel
 3	import math
 4	
 5	# --- 데이터 모델 정의 ---
 6	# Pydantic을 사용하여 API 요청 및 응답의 데이터 구조를 엄격하게 정의합니다.
 7	class BudgetSimulationRequest(BaseModel):
 8	    """예산 시뮬레이션 요청 바디"""
 9	    project_name: str
10	    target_budget: float  # 목표 예산 (Input)
11	    estimated_cost: float # 예상되는 최종 비용 (Input)
12	    risk_variance_factor: float = 0.05 # 프로젝트의 내재적 위험 변동 계수 (5% 기본값)
13	
14	class BudgetSimulationResponse(BaseModel):
15	    """SI Index 시뮬레이션 결과"""
16	    project_name: str
17	    si_index: float # 안정성 지수 (0.0 ~ 1.0)
18	    is_compliant: bool # 99% 준수율(0.99) 임계값 충족 여부
19	    message: str
20	
21	app = FastAPI(
22	    title="SH Core Matching API",
23	    description="예산 통제 및 안정성 지수(SI Index) 계산 엔진"
24	)
25	
26	# --- 핵심 비즈니스 로직 ---
27	def calculate_si_index(target_budget: float, estimated_cost: float, variance_factor: float) -> float:
28	    """
29	    예산 통제 로직을 기반으로 SI Index를 계산합니다.
30	    SI Index는 1.0에 가까울수록 재정적 통제감이 높음을 의미합니다.
31	    
32	    Chaos -> Clarity로의 전환을 정량적으로 구현합니다.
33	    
34	    Args:
35	        target_budget: 목표 예산.
36	        estimated_cost: 예상 비용.
37	        variance_factor: 내재적 위험 변동 계수.
38	        
39	    Returns:
40	        SI Index 값 (0.0 ~ 1.0).
41	    """
42	    if target_budget <= 0:
43	        # 예산이 0이거나 음수인 경우, 계산 불가로 처리하고 극도의 불안정성(Chaos)을 부여합니다.
44	        return 0.0
45	
46	    # 1. 예산 초과/절감 비율 계산
47	    cost_deviation_ratio = abs(estimated_cost - target_budget) / target_budget
48	    
49	    # 2. 내재적 위험(Variance)을 반영하여 실제 불안정성(Chaos)을 증폭시킵니다.
50	    # (예상치 못한 변동성으로 인한 리스크)
51	    weighted_instability = cost_deviation_ratio * (1 + variance_factor)
52	    
53	    # 3. SI Index 계산: 1.0 (완벽한 통제)에서 불안정성을 뺍니다.
54	    si_index = 1.0 - weighted_instability
55	    
56	    # SI Index가 0 미만이 되지 않도록 클램핑합니다.
57	    return max(0.0, si_index)
58	
59	
60	# --- API 엔드포인트 ---
61	@app.post("/api/v1/simulation/si_index", response_model=BudgetSimulationResponse)
62	async def get_si_index(request: BudgetSimulationRequest):
63	    """
64	    특정 프로젝트의 예산 시뮬레이션 결과를 받아 SI Index를 반환합니다.
65	    """
66	    
67	    si_index = calculate_si_index(
68	        request.target_budget, 
69	        request.estimated_cost, 
70	        request.risk_variance_factor
71	    )
72	    
73	    # 핵심 가치 검증: 99% 준수율 (SI Index >= 0.99)
74	    threshold = 0.99
75	    is_compliant = si_index >= threshold
76	    
77	    if si_index < 0.1:
78	        # SI Index가 극도로 낮을 경우, 시스템적 오류 또는 극심한 위험을 알립니다.
79	        raise HTTPException(status_code=400, detail="Critical Risk: SI Index is below minimum threshold (0.1). Simulation aborted.")
80	    
81	    message = "Clarity achieved" if is_compliant else "Caution: Risk detected, monitor deviation."
82	    
83	    return BudgetSimulationResponse(
84	        project_name=request.project_name,
85	        si_index=round(si_index, 4),
86	        is_compliant=is_compliant,
87	        message=message
88	    )
89	
90	# --- 자기 검증 루프 실행 ---
91	# 이 코드가 제대로 동작하는지 확인하기 위한 간단한 실행 명령어입니다.
92	# 실제 서비스 환경에서는 테스트 코드를 사용해야 하지만, MVP 검증을 위해 uvicorn을 사용합니다.
93	
94	print("✅ FastAPI Core API (SI Index Calculation) 구현 완료.")
95	print("🔧 다음 단계는 이 API가 예상대로 작동하는지 테스트하는 것입니다.")
```
