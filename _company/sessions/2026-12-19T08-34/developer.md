# 💻 코다리 — Designer가 정의한 3단계 매칭 여정의 핵심 로직인 RiskCalculator의 나머지 비선형 함수와 API 엔드포인트를 완벽하게 완성하십시오. 또한, 향후 프론트엔드 통합 테스트를 위해 End-to-End 테스트 환경 및 자동 검증 루프(Self-Verification Loop)를 구축하고 초기 테스트 스위트를 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시를 검토했습니다. 핵심 로직인 `RiskCalculator`의 비선형 함수 완성, API 엔드포인트 최종화, 그리고 E2E 테스트 환경 구축은 MVP의 견고성을 확보하는 데 필수적인 작업입니다. 코드 한 줄도 테스트 없이 넘어갈 수 없죠. ⚙️

현재 `risk_calculator.py`와 `test_risk_calculator.py`가 존재하지만, 비선형 로직의 완전성 및 E2E 검증 루프를 구축하려면 기존 코드를 먼저 철저히 파악해야 합니다.

우선, 백엔드 로직의 현재 상태와 API 엔드포인트의 구조를 확인하겠습니다.

<read_file path="d:\AI 1인 기업 test\backend\risk_calculator.py"/>

📊 평가: 진행중 — 핵심 로직의 현재 상태와 누락된 비선형 함수를 파악하기 위해 파일 내용을 검토 중입니다.
📝 다음 단계: `risk_calculator.py`의 내용 분석 후, 비선형 함수 구현 및 FastAPI 엔드포인트 완성을 위한 수정 계획을 수립하겠습니다.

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
