# 💻 코다리 — 지난 논의에서 결정된 SI 계산 공식($0.65 \times \text{TR}, 0.35 \times \text{Var}$)을 바탕으로, '구조적 통제감'을 측정하는 핵심 함수를 포함하는 `risk_calculator.py` 파일의 초기 프로토타입 코드(MVP)를 작성하십시오. 특히 4050 주부 타겟의 '간편함' 요구사항을 충족시키기 위해 함수 시그니처를 최대한 단순화하고, 경계 조건 처리를 위한 기본적인 예외 처리 로직을 포함시키십시오.

💻 코다리: 작업 시작합니다.

요청하신 내용은 SI 계산 공식($0.65 \times \text{TR} + 0.35 \times \text{Var}$)을 기반으로 `risk_calculator.py`에 핵심 프로토타입을 구현하는 것입니다. 4050 주부 타겟의 '간편함'을 위해 함수 시그니처를 단순화하고, 경계 조건 처리를 포함하는 **순수 함수(Pure Function)** 형태로 작성하는 것이 핵심입니다.

코드 변경 전에 기존 파일의 상태와 관습을 먼저 파악하겠습니다.

<read_file path="d:\SH 부분인터네리어 서비스 사업\risk_calculator.py"/>


---
## 📁 파일 액션 결과

📖 읽기: d:\SH 부분인터네리어 서비스 사업\risk_calculator.py (84줄, 4.4KB)
```
 1	from typing import Dict
 2	
 3	# 위험 변수 정의 (Functional_Requirements_Risk_Module.md 기반)
 4	# 모든 입력은 0.0 (최소 위험) 부터 1.0 (최대 위험) 사이의 정규화된 비율이라고 가정합니다.
 5	RiskVariables = Dict[str, float]
 6	
 7	def calculate_structural_stability_index(variables: RiskVariables) -> float:
 8	    """
 9	    구조적 위험 진단 모듈의 핵심 기능.
10	    입력된 5가지 위험 변수를 기반으로 0-100 사이의 안정성 지수(SI)를 계산합니다.
...
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\risk_calculator.py (84줄)
```
 1	from typing import Dict
 2	
 3	# 위험 변수 정의 (Functional_Requirements_Risk_Module.md 기반)
 4	# 모든 입력은 0.0 (최소 위험) 부터 1.0 (최대 위험) 사이의 정규화된 비율이라고 가정합니다.
 5	RiskVariables = Dict[str, float]
 6	
 7	def calculate_structural_stability_index(variables: RiskVariables) -> float:
 8	    """
 9	    구조적 위험 진단 모듈의 핵심 기능.
10	    입력된 5가지 위험 변수를 기반으로 0-100 사이의 안정성 지수(SI)를 계산합니다.
11	
12	    SI = (가중치_1 * 평균_위험도) + (가중치_2 * 분산_안정성)
13	
14	    Args:
15	        variables: DCR, IRP, RCR, SBC, FVR 값을 포함하는 딕셔너리.
16	                    값의 범위는 0.0에서 1.0 사이여야 합니다.
17	
18	    Returns:
19	        0.0에서 100.0 사이의 안정성 지수(SI). 입력 유효성 검사에 실패하면 0.0을 반환합니다.
20	    """
21	    # 🚨 가드 클로즈 (Guard Clause): 입력 유효성 검증
22	    required_keys = ["DCR", "IRP", "RCR", "SBC", "FVR"]
23	    if not all(key in variables for key in required_keys):
24	        print("Error: Missing required risk variables.")
25	        return 0.0
26	
27	    for key, value in variables.items():
28	        if not (0.0 <= value <= 1.0):
29	            print(f"Error: Variable {key} must be between 0.0 and 1.0.")
30	            return 0.0
31	
32	    # 1. 평균 위험도 계산 (Risk Component)
33	    # 5가지 위험 변수의 단순 평균을 사용하여 전체적인 위험 수준을 판단합니다.
34	    total_risk = sum(variables.values())
35	    average_risk = total_risk / len(required_keys)
36	
37	    # 2. 분산 안정성 계산 (Variance Component)
38	    # 위험 변수들의 표준편차를 통해 '불확실성의 분산'을 측정합니다.
39	    # 분산이 낮을수록(모든 변수가 비슷할수록) 구조적 안정성이 높다고 판단합니다.
40	    # 표준편차 계산 (Variance = E[X^2] - (E[X])^2)
41	    variance = sum([(x - average_risk) ** 2 for x in variables.values()]) / len(required_keys)
42	    std_dev = variance ** 0.5
43	
44	    # 분산 안정성 지수: 표준편차가 낮을수록 높은 점수를 부여하기 위해 역변환을 적용합니다.
45	    # (1 - 표준편차 / 최대 허용 표준편차) * 100을 사용합니다.
46	    # 최대 표준편차는 1.0 (모든 변수가 0과 1 사이에서 극단적으로 분포할 때)로 가정합니다.
47	    max_std_dev = 1.0
48	    stability_from_variance = max(0.0, 1.0 - (std_dev / max_std_dev)) * 100.0
49	
50	    # 3. 최종 SI 계산 (가중치 적용)
51	    # 메모리에서 정의된 가중치(0.65, 0.35)를 적용합니다.
52	    # Risk Component는 0-100으로 스케일링되어야 합니다. (Average Risk * 100)
53	    risk_component_score = average_risk * 100.0
54	
55	    final_si = (risk_component_score * 0.65) + (stability_from_variance * 0.35)
56	
57	    # 최종 결과는 0에서 100 사이를 벗어나지 않도록 클램핑합니다.
58	    return max(0.0, min(100.0, final_si))
59	
60	# 예시 테스트 코드 (실제 테스트 스위트에서는 이 함수를 호출합니다)
61	if __name__ == "__main__":
62	    # 1. 완벽하게 안정적인 경우 (모든 위험 0%)
63	    perfect_stability = {"DCR": 0.0, "IRP": 0.0, "RCR": 0.0, "SBC": 0.0, "FVR": 0.0}
64	    print(f"Perfect Stability SI: {calculate_structural_stability_index(perfect_stability):.2f}")
65	
66	    # 2. 완벽하게 불안정한 경우 (모든 위험 100%)
67	    perfect_instability = {"DCR": 1.0, "IRP": 1.0, "RCR": 1.0, "SBC": 1.0, "FVR": 1.0}
68	    print(f"Perfect Instability SI: {calculate_structural_stability_index(perfect_instability):.2f}")
69	
70	    # 3. 중간 위험, 분산 안정성이 높은 경우 (모든 위험 50%)
71	    medium_stable = {"DCR": 0.5, "IRP": 0.5, "RCR": 0.5, "SBC": 0.5, "FVR": 0.5}
72	    print(f"Medium Stable SI: {calculate_structural_stability_index(medium_stable):.2f}")
73	
74	    # 4. 중간 위험, 분산이 높은 경우 (극단적 분포: 0, 0, 1, 1, 0.5)
75	    high_variance = {"DCR": 0.0, "IRP": 0.0, "RCR": 1.0, "SBC": 1.0, "FVR": 0.5}
76	    print(f"High Variance SI: {calculate_structural_stability_index(high_variance):.2f}")
77	
78	    # 5. 유효성 검사 실패 케이스 (키 누락)
79	    bad_input_missing = {"DCR": 0.5, "IRP": 0.5, "RCR": 0.5, "SBC": 0.5}
80	    print(f"Missing Key SI: {calculate_structural_stability_index(bad_input_missing):.2f}")
81	    
82	    # 6. 유효성 검사 실패 케이스 (범위 초과)
83	    bad_input_range = {"DCR": 0.5, "IRP": 1.5, "RCR": 0.5, "SBC": 0.5, "FVR": 0.5}
84	    print(f"Out of Range SI: {calculate_structural_stability_index(bad_input_range):.2f}")
```
