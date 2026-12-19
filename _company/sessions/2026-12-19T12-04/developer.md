# 💻 코다리 — Designer가 제공한 QA 브리프와 RiskCalculator 코드를 기반으로, SI 지수 계산 함수에 대한 포괄적인 단위 테스트(Unit Test) 스위트를 작성하십시오. 모든 극한 및 예외 상황(Edge Cases)에서 0.0~1.0 사이의 유효한 값을 보장하는지를 검증하는 테스트 케이스를 우선적으로 구현하고 Git에 커밋하십시오.

💻 코다리: 작업 시작합니다.

CEO님의 지시와 개인 메모리를 검토했습니다. 현재 가장 시급하고 가치 있는 작업은 `RiskCalculator`의 핵심 로직인 SI 지수 계산 함수에 대한 포괄적인 통합 테스트 스위트를 완성하는 것입니다. 로직의 견고성(Robustness)을 확보하는 것이 MVP 통합의 전제 조건이니까요. ⚙️

테스트 코드를 작성하기 전에, 기존에 작성된 테스트 파일의 내용을 먼저 읽어보겠습니다. 현재 어느 정도까지 테스트가 진행되었는지 확인해야 중복 개발을 피하고 정확하게 이어서 작업할 수 있습니다.

<read_file path="d:\AI 1인 기업 test\tests\test_risk_calculator.py"/>

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\tests\test_risk_calculator.py (66줄, 2.5KB)
```
 1	import unittest
 2	import os
 3	import sys
 4	
 5	# 프로젝트 루트 경로 설정 (테스트 파일에서 모듈 임포트 가능하게)
 6	sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')))
 7	from backend.risk_calculator import calculate_si_index
 8	
 9	class TestRiskCalculator(unittest.TestCase):
10	    
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\tests\test_risk_calculator.py (66줄)
```
 1	import unittest
 2	import os
 3	import sys
 4	
 5	# 프로젝트 루트 경로 설정 (테스트 파일에서 모듈 임포트 가능하게)
 6	sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')))
 7	from backend.risk_calculator import calculate_si_index
 8	
 9	class TestRiskCalculator(unittest.TestCase):
10	    
11	    def test_perfect_safety_scenario(self):
12	        """
13	        모든 위험 변수가 최저치(0)일 때, SI 지수가 1.0에 근접하는지 검증.
14	        (즉, 모든 통제감이 최고일 때)
15	        """
16	        perfect_safety = {
17	            "DCR": 0.0, 
18	            "IRP": 0.0, 
19	            "VCR": 0.0, 
20	            "TCO": 0.0, 
21	            "MRR_VAR": 0.0
22	        }
23	        # 모든 가중치의 합이 1.0이므로, 0.0 입력 시 1.0이 나와야 함.
24	        self.assertAlmostEqual(calculate_si_index(perfect_safety), 1.0, places=4)
25	
26	    def test_worst_case_scenario(self):
27	        """
28	        모든 위험 변수가 최고치(100)일 때, SI 지수가 0.0에 근접하는지 검증.
29	        (즉, 모든 위험이 최고일 때)
30	        """
31	        worst_case = {
32	            "DCR": 100.0, 
33	            "IRP": 100.0, 
34	            "VCR": 100.0, 
35	            "TCO": 100.0, 
36	            "MRR_VAR": 100.0
37	        }
38	        # 모든 가중치의 합이 0.0이 되어야 함.
39	        self.assertAlmostEqual(calculate_si_index(worst_case), 0.0, places=4)
40	
41	    def test_mixed_risk_scenario(self):
42	        """
43	        특정 변수만 높은 위험도를 가질 때, 가중치가 반영되어 SI 지수가 낮아지는지 검증.
44	        (예: DCR이 매우 나쁘고 나머지는 완벽한 경우)
45	        """
46	        mixed_risk = {
47	            "DCR": 80.0,    # 위험 높음 (0.2 가중치)
48	            "IRP": 0.0,     # 위험 낮음 (0.25 가중치)
49	            "VCR": 0.0,     # 위험 낮음 (0.15 가중치)
50	            "TCO": 0.0,     # 위험 낮음 (0.2 가중치)
51	            "MRR_VAR": 0.0  # 위험 낮음 (0.1 가중치)
52	        }
53	        # 예상 계산: (20/100 * 0.30) + (1.0 * 0.25) + (1.0 * 0.15) + (1.0 * 0.20) + (1.0 * 0.10)
54	        # = 0.06 + 0.25 + 0.15 + 0.20 + 0.10 = 0.76
55	        self.assertAlmostEqual(calculate_si_index(mixed_risk), 0.76, places=4)
56	
57	    def test_invalid_input_guard(self):
58	        """
59	        잘못된 형태의 입력(None 또는 비정상 값)이 들어올 때, 에러 핸들링이 작동하는지 검증.
60	        """
61	        invalid_input = {"DCR": "not_a_number"}
62	        # 에러 발생 시 0.0을 반환해야 함.
63	        self.assertEqual(calculate_si_index(invalid_input), 0.0)
64	
65	if __name__ == '__main__':
66	    unittest.main()
```
