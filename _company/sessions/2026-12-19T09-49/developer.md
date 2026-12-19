# 💻 코다리 — risk_calculator.py 파일에 정의된 SI 지수 계산 로직(calculate_si_index)에 대한 포괄적인 통합 테스트 스위트(Integration Test Suite)를 작성하십시오. 특히, 극한의 위험 변수 입력(0.0, 100.0) 및 예외 상황(None, 비정상적인 데이터 타입) 발생 시, 가드 로직(Guard Logic)과 에러 처리(Error Handling)가 정상 작동하여 SI 지수가 0.0~1.0 범위 내에서 반환되는지 완벽하게 검증하는 테스트 케이스를 구현하고, 테스트 커버리지를 100% 달성하십시오.

💻 코다리: 작업 시작합니다.

CEO님의 지시는 명확합니다. SI 지수 계산 로직의 견고성(Robustness) 확보는 MVP 통합의 전제 조건이죠. 코드 한 줄이라도 예측 불가능한 상황에 대비하지 않으면, 서비스는 곧 깨집니다. 🐛

최우선 과제는 `risk_calculator.py`의 `calculate_si_index` 함수가 극한 상황과 예외 상황에서 0.0~1.0 범위의 유효한 값을 반환하도록 완벽히 검증하는 것입니다.

현재 작업 환경을 탐색하겠습니다. 기존 로직과 테스트 케이스를 먼저 확인해야, 빠진 검증 지점(Test Coverage Gap)을 정확히 찾아낼 수 있습니다.

<read_file path="d:\AI 1인 기업 test\backend\risk_calculator.py"/>
<read_file path="d:\AI 1인 기업 test\tests\test_risk_calculator.py"/>

📊 평가: 진행중 — 핵심 로직과 기존 테스트 스위트를 분석하여 누락된 극한 및 예외 케이스를 추가할 준비를 하고 있습니다.
📝 다음 단계: 기존 파일 내용 분석 후, 요구사항에 맞는 통합 테스트 케이스를 작성하고 `test_risk_calculator.py`를 편집하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\backend\risk_calculator.py (48줄, 2.0KB)
```
 1	from typing import Dict
 2	
 3	# 핵심 위험 변수의 가중치 및 로직 상수 정의
 4	# 이 값들은 향후 PMF 검증을 통해 조정될 예정임.
 5	WEIGHTS = {
 6	    "DCR": 0.30,  # Debt Coverage Ratio (채무 상환 능력)
 7	    "IRP": 0.25,  # Income Ratio Pressure (수익 압박 지수)
 8	    "VCR": 0.15,  # Volatility Coverage Ratio (변동성 대응력)
 9	    "TCO": 0.20,  # Total Cost Overrun (총 비용 초과 위험)
10	    "MRR_VAR": 0.10 # Monthly Revenue Volatility (월 매출 변동성)
...
```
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
파일: d:\AI 1인 기업 test\backend\risk_calculator.py (48줄)
```
 1	from typing import Dict
 2	
 3	# 핵심 위험 변수의 가중치 및 로직 상수 정의
 4	# 이 값들은 향후 PMF 검증을 통해 조정될 예정임.
 5	WEIGHTS = {
 6	    "DCR": 0.30,  # Debt Coverage Ratio (채무 상환 능력)
 7	    "IRP": 0.25,  # Income Ratio Pressure (수익 압박 지수)
 8	    "VCR": 0.15,  # Volatility Coverage Ratio (변동성 대응력)
 9	    "TCO": 0.20,  # Total Cost Overrun (총 비용 초과 위험)
10	    "MRR_VAR": 0.10 # Monthly Revenue Volatility (월 매출 변동성)
11	}
12	
13	def calculate_si_index(risk_variables: Dict[str, float]) -> float:
14	    """
15	    5가지 핵심 위험 변수를 기반으로 안전 지수(Safety Index, SI)를 계산합니다.
16	    SI는 0.0 (최대 위험)에서 1.0 (최대 안정감) 사이의 값을 가집니다.
17	    
18	    Args:
19	        risk_variables: {'DCR': x, 'IRP': y, ...} 형태의 위험 변수 딕셔너리. 
20	                         (각 값은 0.0 ~ 100.0 범위로 가정)
21	
22	    Returns:
23	        계산된 SI 지수 (float, 0.0 ~ 1.0).
24	    """
25	    try:
26	        # 1. 각 변수를 0.0 ~ 1.0 사이의 정규화된 위험 점수로 변환 (위험도가 높을수록 점수 증가)
27	        # (100 - 값) / 100 을 사용하여, 높은 변수값이 높은 위험 점수로 변환함.
28	        normalized_risks = {
29	            key: (100.0 - risk_variables.get(key, 0.0)) / 100.0
30	            for key in WEIGHTS.keys()
31	        }
32	
33	        # 2. 가중치 적용 및 합산
34	        weighted_sum = 0.0
35	        for key, weight in WEIGHTS.items():
36	            weighted_sum += normalized_risks[key] * weight
37	
38	        # 3. 최종 SI 지수 산출 (가중 합계가 곧 SI 지수가 됨)
39	        # SI 지수는 1.0에 가까울수록 안정적임을 의미함.
40	        si_index = round(weighted_sum, 4)
41	        
42	        # 안전장치 (Guard)
43	        return max(0.0, min(1.0, si_index))
44	
45	    except Exception as e:
46	        # 외부 입력에 대한 가드 처리
47	        print(f"⚠️ Risk Calculation Error: {e}")
48	        return 0.0 # 에러 발생 시 최소 안전 지수 0.0 반환 (최대 위험 상태)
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
