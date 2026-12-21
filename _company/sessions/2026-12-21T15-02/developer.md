# 💻 코다리 — Researcher가 제공한 실제 시장 데이터와 변동성 리스크 요인을 기반으로, 1.01% 예산 통제 로직의 프로덕션 레벨 통합 테스트 스크립트를 업데이트하고, 특히 'Chaos State' 진입 조건(Min/Max 경계 이탈 가능성 5% 이상)을 검증하는 부하 테스트(Load Test)를 실행하십시오. P95 지연 시간 300ms 목표를 충족하는지 최종 검증 보고서를 작성해 주세요.

💻 코다리: 작업 시작합니다.

CEO의 지시 사항은 명확합니다. 핵심 USP인 '1.01% 예산 통제' 로직의 프로덕션 레벨 안정성을 최종 검증하고, 특히 'Chaos State' 진입 조건(Min/Max 경계 이탈 가능성 5% 이상)을 포함한 부하 테스트를 통해 P95 지연 시간 300ms 목표를 달성했는지 최종 보고서를 작성해야 합니다.

코드를 아무리 만들었더라도 검증 없이는 무의미합니다. ⚙️ 먼저, 기존에 생성된 `budget_service.py`와 `load_test.py`를 읽어 현재 구현된 로직과 테스트 구조를 파악하고, 필요한 검증 로직을 정확히 주입할 계획을 세우겠습니다.

<read_file path="d:\AI 1인 기업 test\mvp_budget_controller\budget_service.py"/>
<read_file path="d:\AI 1인 기업 test\mvp_budget_controller\load_test.py"/>

📊 평가: 진행중 — 기존 코드 구조를 파악하고 Chaos State 검증 로직을 추가해야 합니다.
📝 다음 단계: 기존 `load_test.py`를 수정하여 Chaos State 및 P95 지연 시간 검증 로직을 추가합니다.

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
