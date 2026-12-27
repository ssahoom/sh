# 💻 코다리 — 최종 목업 디자인 스펙(Mockup_Final_Design_Specs_Concepts_A_B_C.md)을 기반으로, 핵심 USP인 '0.01% 예산 편차율 통제' 기능을 포함하는 MVP 랜딩 페이지의 컴포넌트 스켈레톤 및 데이터 흐름(Data Flow)을 구현하십시오. P95 응답 시간 300ms를 충족하도록 초기 로직을 설계하고 Git을 통해 관리하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 확인했습니다. MVP 랜딩 페이지의 핵심 USP인 '0.01% 예산 편차율 통제' 기능을 포함하는 컴포넌트 스켈레톤 및 데이터 흐름 구현이 목표입니다. P95 < 300ms 성능 기준을 충족하도록 로직의 기술적 완결성을 확보하고 Git으로 관리하는 것이 우선입니다.

우선, 현재 구현된 예산 통제 로직(`budget_controller.py`)과 테스트 케이스(`test_budget_controller.py`)를 먼저 검토하겠습니다. 핵심 로직의 정확성과 구조를 파악해야, 랜딩 페이지 컴포넌트 스켈레톤에 안전하게 통합할 수 있습니다. 코드의 현재 상태와 데이터 계약을 먼저 확인하는 것이 가장 중요합니다.

<read_file path="d:\AI 1인 기업 test\budget_controller.py"/>
<read_file path="d:\AI 1인 기업 test\test_budget_controller.py"/>

📊 평가: 진행중 — 현재 구현된 핵심 로직의 구조와 성능 기준 충족 여부를 확인하는 단계입니다.
📝 다음 단계: 기존 로직 분석 후, 랜딩 페이지 컴포넌트를 위한 데이터 흐름 및 API 스켈레톤을 구현하고 통합 테스트를 진행합니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\budget_controller.py (80줄, 3.3KB)
```
 1	from typing import Dict, Any
 2	import time
 3	
 4	# SH의 핵심 기준: 최대 허용 예산 편차율 (0.01% = 0.0001)
 5	MAX_ACCEPTABLE_VARIANCE_RATE = 0.0001
 6	
 7	class BudgetController:
 8	    """
 9	    변경 요청에 따른 예산 영향을 정량적으로 계산하고,
10	    SH가 보장하는 0.01% 통제 기준을 만족하는지 검증합니다.
...
```
📖 읽기: d:\AI 1인 기업 test\test_budget_controller.py (66줄, 3.3KB)
```
 1	import unittest
 2	from budget_controller import BudgetController, MAX_ACCEPTABLE_VARIANCE_RATE
 3	
 4	class TestBudgetController(unittest.TestCase):
 5	    
 6	    def setUp(self):
 7	        """각 테스트 실행 전에 Controller 인스턴스를 초기화합니다."""
 8	        self.controller = BudgetController()
 9	        self.initial_budget = 100000.0
10	
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\budget_controller.py (80줄)
```
 1	from typing import Dict, Any
 2	import time
 3	
 4	# SH의 핵심 기준: 최대 허용 예산 편차율 (0.01% = 0.0001)
 5	MAX_ACCEPTABLE_VARIANCE_RATE = 0.0001
 6	
 7	class BudgetController:
 8	    """
 9	    변경 요청에 따른 예산 영향을 정량적으로 계산하고,
10	    SH가 보장하는 0.01% 통제 기준을 만족하는지 검증합니다.
11	    """
12	
13	    def __init__(self):
14	        self.start_time = time.perf_counter()
15	
16	    def analyze_change_request(self, current_budget: float, requested_change_cost: float, material_lock_status: bool) -> Dict[str, Any]:
17	        """
18	        변경 요청의 총 예상 비용을 계산하고, 허용 편차율을 검증합니다.
19	        
20	        Args:
21	            current_budget: 현재 프로젝트의 총 예산.
22	            requested_change_cost: 변경 요청에 따른 추가 비용.
23	            material_lock_status: 자재 가격 잠금 기능 활성화 여부.
24	            
25	        Returns:
26	            분석 결과 (Variance, Status, Message).
27	        """
28	        
29	        # 1. 비용 계산 (자재 잠금 상태에 따라 변동성 반영)
30	        # 자재 잠금이 해제되면, 비용에 0.001~0.005%의 불확실성 변동분을 가정합니다.
31	        if not material_lock_status:
32	            variance_factor = 1.0 + (0.001 + 0.005) / 2 # 가중 평균 변동분
33	            total_projected_cost = current_budget + (requested_change_cost * variance_factor)
34	        else:
35	            total_projected_cost = current_budget + requested_change_cost
36	
37	        # 2. 편차율 계산
38	        # 편차율 = (최종 예상 비용 - 원래 예산) / 원래 예산
39	        budget_variance_rate = (total_projected_cost - current_budget) / current_budget
40	
41	        # 3. 통제 기준 검증 (핵심 USP 검증)
42	        is_controlled = budget_variance_rate <= MAX_ACCEPTABLE_VARIANCE_RATE
43	        
44	        # 4. 성능 측정 (P95 < 300ms 목표 검증)
45	        end_time = time.perf_counter()
46	        execution_time_ms = (end_time - self.start_time) * 1000
47	
48	        result = {
49	            "is_controlled": is_controlled,
50	            "budget_variance_rate": budget_variance_rate,
51	            "total_projected_cost": total_projected_cost,
52	            "execution_time_ms": execution_time_ms,
53	            "status_message": "Clarity" if is_controlled else "Chaos"
54	        }
55	        
56	        return result
57	
58	# --- 예시 사용 (디버깅용) ---
59	if __name__ == "__main__":
60	    controller = BudgetController()
61	    
62	    # Case 1: 통제 가능 (Clarity)
63	    result_clear = controller.analyze_change_request(
64	        current_budget=100000.0, 
65	        requested_change_cost=10.0, 
66	        material_lock_status=True
67	    )
68	    print("--- [Clarity Case] ---")
69	    print(f"Controlled: {result_clear['is_controlled']}, Variance: {result_clear['budget_variance_rate']:.6f}, Time: {result_clear['execution_time_ms']:.2f}ms")
70	
71	    # Case 2: 통제 불가능 (Chaos) - 0.0001 초과 시뮬레이션
72	    # 예산 100000에서 0.0001 초과 비용 발생 (100000 * 0.0001 = 10)
73	    # 요청 비용이 10.01 이상이면 Chaos 발생
74	    result_chaos = controller.analyze_change_request(
75	        current_budget=100000.0, 
76	        requested_change_cost=10.01, 
77	        material_lock_status=True
78	    )
79	    print("\n--- [Chaos Case] ---")
80	    print(f"Controlled: {result_chaos['is_controlled']}, Variance: {result_chaos['budget_variance_rate']:.6f}, Time: {result_chaos['execution_time_ms']:.2f}ms")
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\test_budget_controller.py (66줄)
```
 1	import unittest
 2	from budget_controller import BudgetController, MAX_ACCEPTABLE_VARIANCE_RATE
 3	
 4	class TestBudgetController(unittest.TestCase):
 5	    
 6	    def setUp(self):
 7	        """각 테스트 실행 전에 Controller 인스턴스를 초기화합니다."""
 8	        self.controller = BudgetController()
 9	        self.initial_budget = 100000.0
10	
11	    def test_01_clarity_material_locked(self):
12	        """자재 잠금이 되어 있고 편차율이 기준 이하일 때 (Clarity) 테스트"""
13	        # 요청 비용: 5.0. 편차율: 5.0 / 100000.0 = 0.00005 (0.0001 이하)
14	        result = self.controller.analyze_change_request(
15	            current_budget=self.initial_budget, 
16	            requested_change_cost=5.0, 
17	            material_lock_status=True
18	        )
19	        self.assertTrue(result['is_controlled'], "Clarity Case failed: Should be controlled.")
20	        self.assertLessEqual(result['budget_variance_rate'], MAX_ACCEPTABLE_VARIANCE_RATE)
21	        
22	    def test_02_chaos_exceeding_limit(self):
23	        """요청 비용이 기준 초과일 때 (Chaos) 테스트"""
24	        # 요청 비용: 10.01. 편차율: 10.01 / 100000.0 = 0.0001001 (0.0001 초과)
25	        result = self.controller.analyze_change_request(
26	            current_budget=self.initial_budget, 
27	            requested_change_cost=10.01, 
28	            material_lock_status=True
29	        )
30	        self.assertFalse(result['is_controlled'], "Chaos Case failed: Should exceed limit.")
31	        self.assertGreater(result['budget_variance_rate'], MAX_ACCEPTABLE_VARIANCE_RATE)
32	
33	    def test_03_chaos_unlocked_material(self):
34	        """자재 잠금이 풀려 변동성(Variance Factor)이 적용되어 Chaos가 발생하는지 테스트"""
35	        # 기본 요청 비용 10.0. 자재 풀림 시 최소 변동분 (1.001) 적용.
36	        # 10.0 * 1.001 = 10.01. 편차율: 0.0001001 (Chaos)
37	        result = self.controller.analyze_change_request(
38	            current_budget=self.initial_budget, 
39	            requested_change_cost=10.0, 
40	            material_lock_status=False
41	        )
42	        self.assertFalse(result['is_controlled'], "Unlocked Material Case failed: Should be Chaos due to variance.")
43	        
44	    def test_04_zero_change_request(self):
45	        """변경 요청이 없을 때 (0) 테스트"""
46	        result = self.controller.analyze_change_request(
47	            current_budget=self.initial_budget, 
48	            requested_change_cost=0.0, 
49	            material_lock_status=True
50	        )
51	        self.assertTrue(result['is_controlled'], "Zero Change Case failed: Should always be controlled.")
52	        self.assertEqual(result['budget_variance_rate'], 0.0)
53	
54	    def test_05_performance_p95_check(self):
55	        """성능 검증: 단일 호출이 300ms 미만인지 확인"""
56	        # 실제 환경에서는 반복 테스트가 필요하나, 단일 호출의 속도를 확인
57	        result = self.controller.analyze_change_request(
58	            current_budget=self.initial_budget, 
59	            requested_change_cost=5.0, 
60	            material_lock_status=True
61	        )
62	        # 이 로직은 매우 가볍기 때문에 항상 통과할 것으로 예상합니다.
63	        self.assertLess(result['execution_time_ms'], 300.0, "Performance Check failed: Execution time exceeds 300ms.")
64	
65	if __name__ == "__main__":
66	    unittest.main(argv=['first-arg-is-ignored'], exit=False)
```
