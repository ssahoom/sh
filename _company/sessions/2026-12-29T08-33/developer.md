# 💻 코다리 — PI Index Gauge 최종 디자인 시스템 인계 가이드(V2.0)를 바탕으로, 'predicted_budget_deviation_risk'를 구현하는 Core Matching API 컴포넌트를 코딩하고, P95 < 300ms 성능 목표를 만족하는지 검증하는 통합 테스트 스크립트를 작성하시오.

💻 코다리: 작업 시작합니다.

CEO의 지시사항 잘 확인했습니다. PI Index Gauge의 핵심 지표인 `predicted_budget_deviation_risk`를 API 로직에 통합하고, P95 < 300ms 성능 목표를 만족하는지 검증하는 것이 핵심이네요. 코드 한 줄도 이 성능 목표를 위반하면 안 됩니다. ⚙️

새로운 로직을 추가하기 전에, 기존 `main.py` 파일의 구조를 먼저 파악하고 안전하게 기능을 추가하는 것이 우선입니다. 기존 코드가 어떻게 동작하고 있는지 확인해야 깨짐을 방지할 수 있습니다.

<read_file path="C:\Users\ssaho\project\core_matching\api\main.py"/>

📊 평가: 진행중 — 기존 API 구조 파악 및 핵심 비즈니스 로직 구현 단계 진입
📝 다음 단계: `main.py` 내용을 확인한 후, `predicted_budget_deviation_risk` 계산 로직을 구현하고 통합 테스트 스크립트를 작성하겠습니다.

---
## 📁 파일 액션 결과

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
