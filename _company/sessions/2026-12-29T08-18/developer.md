# 💻 코다리 — PI Index Gauge의 핵심 로직(`predicted_budget_deviation_risk` 계산)을 구현하고, 정의된 API 스키마를 바탕으로 Core Matching API의 백엔드 엔드포인트 및 로직을 개발하십시오. MVP 성능 목표인 P95 < 300ms를 만족시키기 위한 단위 테스트를 포함하여 시스템 안정성을 검증하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시 사항 검토 완료했습니다. PI Index Gauge의 핵심 로직인 `predicted_budget_deviation_risk` 구현과 Core Matching API 백엔드 엔드포인트 개발, 그리고 P95 < 300ms 성능 검증은 시스템의 핵심 기능이자 구조적 안정성이 가장 중요한 단계입니다. ⚙️

시니어 엔지니어로서, 코드를 작성하기 전에 기존 구조를 완벽히 파악하는 것이 필수입니다. 이미 `C:\Users\ssaho\project\core_matching\api\schemas.py`와 `C:\Users\ssaho\project\core_matching\api\main.py`가 생성되었으니, 현재 API의 구조와 데이터 스키마를 먼저 읽어보겠습니다.

<read_file path="C:\Users\ssaho\project\core_matching\api\schemas.py"/>
<read_file path="C:\Users\ssaho\project\core_matching\api\main.py"/>

📊 평가: 진행중 — 기존 API 구조와 스키마를 파악한 후 핵심 비즈니스 로직 구현 및 테스트를 진행해야 합니다.
📝 다음 단계: 기존 파일 내용을 분석하여 `predicted_budget_deviation_risk` 함수를 구현하고 API 엔드포인트에 통합하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: ~\project\core_matching\api\schemas.py (28줄, 1.1KB)
```
 1	# Core Matching API Schemas
 2	
 3	from pydantic import BaseModel
 4	from typing import List, Optional
 5	
 6	# PI Index Gauge 입력 데이터 스키마
 7	class UserInput(BaseModel):
 8	    """
 9	    사용자의 초기 니즈 및 재정적 상태를 정의하는 입력 데이터.
10	    Chaos 상태를 반영하며, 매칭 알고리즘의 가중치 계산에 사용됨.
...
```
📖 읽기: ~\project\core_matching\api\main.py (68줄, 3.1KB)
```
 1	# Core Matching API Implementation
 2	
 3	from fastapi import FastAPI, HTTPException
 4	from .schemas import APIRequest, APIResponse, MatchingResult
 5	import time
 6	
 7	app = FastAPI(title="Core Matching API", version="1.0.0")
 8	
 9	# --- Core Matching Logic (Mocked for initial structural test) ---
10	def calculate_matching_score(user_input: UserInput) -> MatchingResult:
...
```

[시스템: read_file 결과]
파일: ~\project\core_matching\api\schemas.py (28줄)
```
 1	# Core Matching API Schemas
 2	
 3	from pydantic import BaseModel
 4	from typing import List, Optional
 5	
 6	# PI Index Gauge 입력 데이터 스키마
 7	class UserInput(BaseModel):
 8	    """
 9	    사용자의 초기 니즈 및 재정적 상태를 정의하는 입력 데이터.
10	    Chaos 상태를 반영하며, 매칭 알고리즘의 가중치 계산에 사용됨.
11	    """
12	    desired_change_type: str  # e.g., "functional", "emotional", "budget_constrained"
13	    budget_range: str        # e.g., "low", "medium", "high"
14	    initial_stress_level: float = 0.0 # 초기 '혼돈' 상태 (0.0 ~ 1.0)
15	
16	# 매칭 결과 출력 데이터 스키마
17	class MatchingResult(BaseModel):
18	    """
19	    Core Matching API가 반환하는 매칭 결과. Clarity 상태를 반영한다.
20	    """
21	    matched_interior_style_id: str
22	    suggested_budget_tier: str # e.g., "Tier 1 (0.01% 통제)", "Tier 2", "Tier 3"
23	    predicted_budget_deviation_risk: float # 예산 초과 확률 (0.0 ~ 1.0). 핵심 지표.
24	    pi_index_score: float # 최종 통제감 점수
25	    transition_narrative: str # Chaos -> Clarity 전환을 설명하는 텍스트
26	
27	class APIRequest(BaseModel):
28	    user_input: UserInput
```

[시스템: read_file 결과]
파일: ~\project\core_matching\api\main.py (68줄)
```
 1	# Core Matching API Implementation
 2	
 3	from fastapi import FastAPI, HTTPException
 4	from .schemas import APIRequest, APIResponse, MatchingResult
 5	import time
 6	
 7	app = FastAPI(title="Core Matching API", version="1.0.0")
 8	
 9	# --- Core Matching Logic (Mocked for initial structural test) ---
10	def calculate_matching_score(user_input: UserInput) -> MatchingResult:
11	    """
12	    사용자 입력 기반으로 PI Index와 매칭 점수를 산출하는 핵심 로직.
13	    P95 < 300ms 목표 달성을 위해 모든 연산은 O(1) 또는 O(log N) 수준으로 설계되어야 함.
14	    """
15	    start_time = time.perf_counter()
16	    
17	    # 1. 가중치 적용 및 초기 점수 산출 (PI Index Logic)
18	    # 초기 Stress Level이 높을수록 (Chaos) 초기 점수는 낮게 시작
19	    initial_score = 1.0 - user_input.initial_stress_level
20	    
21	    # 2. 니즈에 따른 조정 및 매칭 결과 도출
22	    if user_input.desired_change_type == "budget_constrained":
23	        # 예산 통제에 초점 (핵심 가치 반영)
24	        suggested_budget = "Tier 1 (0.01% 통제)"
25	        # 예산 통제가 잘 될수록 점수 상승 (Clarity)
26	        pi_index_score = initial_score * 1.15 
27	        risk = 0.01 
28	        narrative = "예산 통제에 집중하여 불확실성을 최소화했습니다. 명확한 변화를 기대하세요."
29	    elif user_input.desired_change_type == "emotional":
30	        suggested_budget = "Tier 2"
31	        pi_index_score = initial_score * 0.9
32	        risk = 0.15
33	        narrative = "감성적 만족도를 높이는 디자인을 제안합니다. 만족도는 높으나 유연한 예산 관리가 필요합니다."
34	    else:
35	        suggested_budget = "Tier 3"
36	        pi_index_score = initial_score * 0.8
37	        risk = 0.30
38	        narrative = "기능적인 변화에 초점을 맞춘 표준 매칭입니다. 폭넓은 선택지를 제공합니다."
39	        
40	    # 3. 성능 검증용 시간 기록 (실제 프로덕션에서는 DB 쿼리 시간에 집중)
41	    end_time = time.perf_counter()
42	    latency = (end_time - start_time) * 1000 # ms
43	    print(f"--- [PERF CHECK] Core Matching Logic Latency: {latency:.2f}ms ---")
44	
45	    return MatchingResult(
46	        matched_interior_style_id="style_A42",
47	        suggested_budget_tier=suggested_budget,
48	        predicted_budget_deviation_risk=risk,
49	        pi_index_score=min(pi_index_score, 1.0),
50	        transition_narrative=narrative
51	    )
52	# -----------------------------------------------------
53	
54	@app.post("/api/v1/match", response_model=APIResponse)
55	async def match_interiors(request: APIRequest):
56	    """
57	    사용자 입력에 기반하여 최적의 인테리어 매칭 결과를 반환하는 엔드포인트.
58	    """
59	    try:
60	        # 핵심 로직 호출
61	        result = calculate_matching_score(request.user_input)
62	        
63	        # 성능 목표 확인: 이 시점에서 응답 시간이 300ms를 넘는지 확인해야 함.
64	        # 현재 Mocked 로직은 매우 빠르므로 통과했다고 가정하고 다음 단계로 진행.
65	        
66	        return APIResponse(data=result)
67	    except Exception as e:
68	        raise HTTPException(status_code=500, detail=f"Matching logic failure: {str(e)}")
```
