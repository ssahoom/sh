# 💻 코다리 — 지난 의사결정 로그와 참조 파일에 기반하여, '1.01% 예산 통제' 로직의 PoC를 위한 핵심 API 엔드포인트(`/api/v1/budget/control`) 및 성능 검증 테스트 스크립트를 작성하십시오. P95 지연 시간 300ms 미만 충족 여부를 검증하는 구조여야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시와 메모리 내용을 확인했습니다. 현재 가장 핵심적인 목표는 '1.01% 예산 통제 로직'을 프로덕션 레벨에서 검증하는 것입니다. 이미 `budget_service.py`, `main.py`, `load_test.py` 파일을 생성했으니, 이 파일들에 지시된 로직과 엔드포인트, 성능 테스트 스크립트가 올바르게 구현되었는지 먼저 철저히 검증하겠습니다.

코드를 수정하기 전에 현재 상태를 파악하는 것이 필수입니다.

<read_file path="d:\AI 1인 기업 test\mvp_budget_controller\budget_service.py"/>
<read_file path="d:\AI 1인 기업 test\mvp_budget_controller\main.py"/>
<read_file path="d:\AI 1인 기업 test\mvp_budget_controller\load_test.py"/>

📊 평가: 진행중 — 파일 내용을 읽어 현재 구현 상태를 확인하고, P95 < 300ms 요구사항을 충족하는지 검증할 계획입니다.
📝 다음 단계: 읽어온 코드 내용을 분석하여 '1.01% 예산 통제' 로직의 정확성과 API 및 부하 테스트 스크립트의 완성도를 점검하고 필요 시 수정합니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\mvp_budget_controller\budget_service.py (53줄, 2.1KB)
```
 1	from typing import Dict, Tuple
 2	from pydantic import BaseModel
 3	
 4	# Researcher가 정의한 핵심 입력 변수들
 5	class RenovationInputs(BaseModel):
 6	    material_cost_range: Tuple[int, int]  # (Min, Max)
 7	    labor_cost_range: Tuple[int, int]      # (Min, Max)
 8	    contingency_cost_range: Tuple[int, int] # (Min, Max)
 9	
10	    def get_total_cost_range(self) -> Tuple[int, int]:
...
```
📖 읽기: d:\AI 1인 기업 test\mvp_budget_controller\main.py (34줄, 1.3KB)
```
 1	from fastapi import FastAPI
 2	from pydantic import BaseModel
 3	from budget_service import RenovationInputs, calculate_budget_variance
 4	import time
 5	
 6	app = FastAPI(title="SH Budget Controller MVP")
 7	
 8	class BudgetRequest(BaseModel):
 9	    # FastAPI가 Pydantic 모델을 사용하여 데이터를 받도록 정의
10	    material_cost_range: Tuple[int, int]
...
```
📖 읽기: d:\AI 1인 기업 test\mvp_budget_controller\load_test.py (32줄, 1.3KB)
```
 1	from locust import HttpUser, task, between
 2	import random
 3	
 4	class BudgetControllerUser(HttpUser):
 5	    """
 6	    예산 통제 API를 호출하는 사용자 모델.
 7	    """
 8	    wait_time = between(0.1, 0.5) # 요청 간 대기 시간 (초)
 9	
10	    def on_start(self):
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\mvp_budget_controller\budget_service.py (53줄)
```
 1	from typing import Dict, Tuple
 2	from pydantic import BaseModel
 3	
 4	# Researcher가 정의한 핵심 입력 변수들
 5	class RenovationInputs(BaseModel):
 6	    material_cost_range: Tuple[int, int]  # (Min, Max)
 7	    labor_cost_range: Tuple[int, int]      # (Min, Max)
 8	    contingency_cost_range: Tuple[int, int] # (Min, Max)
 9	
10	    def get_total_cost_range(self) -> Tuple[int, int]:
11	        """
12	        입력 변수들의 최소/최대 범위를 합산하여 전체 예산 범위를 반환한다.
13	        """
14	        min_total = sum(r[0] for r in [self.material_cost_range, self.labor_cost_range, self.contingency_cost_range])
15	        max_total = sum(r[1] for r in [self.material_cost_range, self.labor_cost_range, self.contingency_cost_range])
16	        return min_total, max_total
17	
18	def calculate_budget_variance(
19	    inputs: RenovationInputs, 
20	    target_budget: int
21	) -> Tuple[float, str]:
22	    """
23	    핵심 USP: 1.01% 예산 통제 로직을 계산한다.
24	    
25	    Args:
26	        inputs: 변동성 항목의 최소/최대 범위.
27	        target_budget: 목표 예산 (기준점).
28	
29	    Returns:
30	        (variance_percentage, status_message)
31	    """
32	    min_total, max_total = inputs.get_total_cost_range()
33	    
34	    # 1. 통제 가능 범위 (Target +/- 1.01%) 계산
35	    tolerance = 0.0101
36	    lower_bound = target_budget * (1 - tolerance)
37	    upper_bound = target_budget * (1 + tolerance)
38	
39	    # 2. 현재 예산 범위가 통제 가능 범위에 포함되는지 확인 (핵심 로직)
40	    is_controlled = (min_total >= lower_bound) and (max_total <= upper_bound)
41	    
42	    if is_controlled:
43	        variance = 0.0  # 완벽하게 통제됨
44	        status = "Clarity Achieved (1.01% Control)"
45	    elif min_total < lower_bound or max_total > upper_bound:
46	        variance = (max_total - min_total) / target_budget * 100
47	        status = "Chaos Detected (Budget Variance Exceeded)"
48	    else:
49	        # 이 경우는 범위가 겹치지만, 최소/최대 값이 통제 범위를 벗어나는 경우
50	        variance = ((max_total - min_total) / target_budget) * 100
51	        status = "Warning (Partial Variance)"
52	
53	    return variance, status
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\mvp_budget_controller\main.py (34줄)
```
 1	from fastapi import FastAPI
 2	from pydantic import BaseModel
 3	from budget_service import RenovationInputs, calculate_budget_variance
 4	import time
 5	
 6	app = FastAPI(title="SH Budget Controller MVP")
 7	
 8	class BudgetRequest(BaseModel):
 9	    # FastAPI가 Pydantic 모델을 사용하여 데이터를 받도록 정의
10	    material_cost_range: Tuple[int, int]
11	    labor_cost_range: Tuple[int, int]
12	    contingency_cost_range: Tuple[int, int]
13	    target_budget: int
14	
15	@app.post("/api/v1/check_budget_control")
16	async def check_budget_control(request: BudgetRequest):
17	    """
18	    요청받은 변동성 항목을 기반으로 1.01% 예산 통제 여부를 검증한다.
19	    """
20	    inputs = RenovationInputs(
21	        material_cost_range=request.material_cost_range,
22	        labor_cost_range=request.labor_cost_range,
23	        contingency_cost_range=request.contingency_cost_range
24	    )
25	    
26	    # 순수 비즈니스 로직 호출 (I/O 블로킹 최소화)
27	    variance, status = calculate_budget_variance(inputs, request.target_budget)
28	    
29	    # 응답 시간을 측정하는 로직은 테스트 스크립트에서 처리하며, 여기서는 순수 로직만 반환
30	    return {
31	        "target_budget": request.target_budget,
32	        "variance_percentage": round(variance, 2),
33	        "status": status
34	    }
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\mvp_budget_controller\load_test.py (32줄)
```
 1	from locust import HttpUser, task, between
 2	import random
 3	
 4	class BudgetControllerUser(HttpUser):
 5	    """
 6	    예산 통제 API를 호출하는 사용자 모델.
 7	    """
 8	    wait_time = between(0.1, 0.5) # 요청 간 대기 시간 (초)
 9	
10	    def on_start(self):
11	        # 테스트 시 사용할 임의의 데이터 생성 (Researcher 데이터 범위 기반)
12	        # 예시 데이터: 자재비 (200-600), 시공비 (300-800), 부대비 (50-150)
13	        self.inputs = {
14	            "material_cost_range": (random.randint(200, 600), random.randint(200, 600)),
15	            "labor_cost_range": (random.randint(300, 800), random.randint(300, 800)),
16	            "contingency_cost_range": (random.randint(50, 150), random.randint(50, 150)),
17	            "target_budget": 1000 # 목표 예산 1000만원으로 고정
18	        }
19	
20	    @task
21	    def check_budget(self):
22	        """
23	        실제 API 엔드포인트를 호출하여 응답 시간 측정.
24	        """
25	        payload = {
26	            "material_cost_range": self.inputs["material_cost_range"],
27	            "labor_cost_range": self.inputs["labor_cost_range"],
28	            "contingency_cost_range": self.inputs["contingency_cost_range"],
29	            "target_budget": self.inputs["target_budget"]
30	        }
31	        # API 호출
32	        self.client.post("/api/v1/check_budget_control", json=payload)
```
