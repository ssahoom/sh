# 💻 코다리 — 핵심 SI Index 계산 로직을 FastAPI 서비스에 통합하고, 로드 테스트를 통해 P95 응답 시간 300ms 제약 조건을 만족하는지 검증하는 테스트 스크립트를 작성 및 실행하십시오.

💻 코다리: 작업 시작합니다.

시니어 엔지니어로서, 성능 요구사항(P95 300ms)은 코어 로직의 생명줄과 같습니다. 로드 테스트 스크립트를 작성하고 실행하기 전에, 현재 서비스 로직과 기존 테스트 환경이 어떻게 구성되어 있는지 철저히 확인해야 합니다. 단순히 "테스트 스크립트 쓴다"고 하는 건 그냥 코딩이지, 검증이 아닙니다. 🐛

우선, 핵심 서비스 파일과 기존 테스트 파일의 구조를 파악하겠습니다.

<read_file path="d:\AI 1인 기업 test\si_index_service.py"/>
<read_file path="d:\AI 1인 기업 test\test_si_index.py"/>

📊 평가: 진행중 — 현재 코어 로직과 테스트 환경을 이해해야 로드 테스트 스크립트 작성 가능
📝 다음 단계: 로직과 테스트 코드를 확인한 후, P95 성능 검증에 최적화된 로드 테스트 스크립트를 작성 및 실행할 예정입니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\si_index_service.py (35줄, 1.4KB)
```
 1	from typing import Dict, Any
 2	
 3	def calculate_si_index(budget_allocated: float, actual_cost: float) -> float:
 4	    """
 5	    SI Index (Stability Index)를 계산하는 핵심 로직.
 6	    재정적 통제감(99% 예산 준수)을 정량적으로 나타냄.
 7	    
 8	    Args:
 9	        budget_allocated: 할당된 총 예산.
10	        actual_cost: 실제 지출된 비용.
...
```
📖 읽기: d:\AI 1인 기업 test\test_si_index.py (32줄, 1.4KB)
```
 1	import unittest
 2	from si_index_service import calculate_si_index
 3	
 4	class TestSIIndexCalculation(unittest.TestCase):
 5	    """
 6	    SI Index 계산 로직의 정확성(99% 정밀도)을 검증하는 단위 테스트.
 7	    """
 8	    
 9	    def test_perfect_control(self):
10	        # 완벽한 예산 준수 (0% 초과)
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\si_index_service.py (35줄)
```
 1	from typing import Dict, Any
 2	
 3	def calculate_si_index(budget_allocated: float, actual_cost: float) -> float:
 4	    """
 5	    SI Index (Stability Index)를 계산하는 핵심 로직.
 6	    재정적 통제감(99% 예산 준수)을 정량적으로 나타냄.
 7	    
 8	    Args:
 9	        budget_allocated: 할당된 총 예산.
10	        actual_cost: 실제 지출된 비용.
11	        
12	    Returns:
13	        SI Index 값 (0.0 - 100.0). 100.0이 완벽한 통제 상태.
14	    """
15	    if budget_allocated <= 0:
16	        # 0으로 나누는 것 방지 및 유효성 검사
17	        return 0.0
18	    
19	    cost_ratio = actual_cost / budget_allocated
20	    
21	    # 통제율 정의: 100% - (초과 비율 * 100)
22	    # 목표는 99% 통제율을 유지하는 것. 
23	    # 실제 비용이 예산을 초과할수록 Index는 급격히 하락함.
24	    
25	    if cost_ratio <= 1.0:
26	        # 예산 준수 시: 100% - (초과분 * 100) => 100%가 최대값
27	        # 예산 대비 사용률이 0.99면 100 - (0.01 * 100) = 99.0
28	        return 100.0 * (1.0 - cost_ratio)
29	    else:
30	        # 예산 초과 시: 통제력 상실. 초과 비율에 비례하여 Index가 급격히 하락.
31	        # 예시: 1.1배 초과 시 (10% 초과), 통제력은 매우 낮음.
32	        # 강제적으로 0%에 수렴하도록 설계하여 위험 신호를 명확히 전달.
33	        return max(0.0, 100.0 * (1.0 - (cost_ratio - 1.0) * 10))
34	
35	# 이 함수는 순수 로직이므로 테스트 용이성이 높음.
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\test_si_index.py (32줄)
```
 1	import unittest
 2	from si_index_service import calculate_si_index
 3	
 4	class TestSIIndexCalculation(unittest.TestCase):
 5	    """
 6	    SI Index 계산 로직의 정확성(99% 정밀도)을 검증하는 단위 테스트.
 7	    """
 8	    
 9	    def test_perfect_control(self):
10	        # 완벽한 예산 준수 (0% 초과)
11	        result = calculate_si_index(budget_allocated=1000.0, actual_cost=0.0)
12	        self.assertAlmostEqual(result, 100.0, places=2, msg="완벽한 통제 상태에서 100%가 나와야 함.")
13	
14	    def test_boundary_99_percent_compliance(self):
15	        # 99% 예산 준수 (1% 여유)
16	        result = calculate_si_index(budget_allocated=1000.0, actual_cost=990.0)
17	        # 목표: 100 - (0.01 * 100) = 99.0
18	        self.assertAlmostEqual(result, 99.0, places=2, msg="99% 준수 시 99.0이 나와야 함.")
19	
20	    def test_over_budget_10_percent(self):
21	        # 10% 초과 (1.1배 지출)
22	        result = calculate_si_index(budget_allocated=1000.0, actual_cost=1100.0)
23	        # 목표: 100 * (1.0 - (1.1 - 1.0) * 10) = 100 * (1.0 - 1.0) = 0.0
24	        self.assertAlmostEqual(result, 0.0, places=2, msg="10% 초과 시 0.0에 근접해야 함.")
25	
26	    def test_zero_budget(self):
27	        # 예산이 0일 때의 가드
28	        result = calculate_si_index(budget_allocated=0.0, actual_cost=100.0)
29	        self.assertEqual(result, 0.0, msg="예산 0일 때 0을 반환해야 함.")
30	
31	if __name__ == '__main__':
32	    unittest.main()
```
