# 💻 코다리 — Designer가 정의한 QA 브리프와 risk_calculator.py 코드를 기반으로, 3단계 매칭 여정의 핵심 기능인 'RiskCalculator' 모듈을 포함한 E2E 프로토타입을 구축하십시오. 특히, SI 지수 계산 로직이 다양한 입력 변수(DCR, IRP, VCR, TCO, MRR_VAR)에 대해 0.0~1.0 범위 내에서 정확하게 작동하는지 테스트하고, 예외 상황(API 오류, 필수 입력값 누락) 발생 시 최대 안전 지수 0.0을 반환하는 가드 로직을 완벽히 구현한 후, Git을 통해 자기 검증 루프를 거쳐 최종 QA 리포트를 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항은 명확합니다. 핵심 로직인 `RiskCalculator`의 견고성을 확보하고, 이를 기반으로 E2E 프로토타입을 구축하여 최종 QA 리포트를 도출해야 합니다. 코드 한 줄도 그냥 안 넘기기 때문에, 먼저 현재 `risk_calculator.py`와 테스트 스위트인 `test_risk_calculator.py`의 상태를 철저히 파악하겠습니다. 특히, 요구하신 '예외 상황 시 0.0 반환' 가드 로직이 구현되어 있는지 확인하는 것이 중요합니다.

먼저, 핵심 비즈니스 로직이 들어있는 `risk_calculator.py`를 읽겠습니다.

<read_file path="d:\AI 1인 기업 test\backend\risk_calculator.py"/>

📊 평가: 진행중 — 핵심 로직의 현재 구현 상태와 견고성 검증이 필요합니다.
📝 다음 단계: `risk_calculator.py` 내용을 분석하여, 입력값 누락 및 예외 상황에 대한 가드 로직이 완벽하게 작동하는지 확인한 후, 필요한 수정 사항을 적용하겠습니다.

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
