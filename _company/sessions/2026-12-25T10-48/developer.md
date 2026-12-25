# 💻 코다리 — 승인된 'SH SI Index Gauge 최종 디자인 시스템 인계 가이드 (V2.0)' 및 핵심 로직 요구사항을 기반으로, 예산 예측 및 통제 가능성을 시각적으로 구현하는 SI Index Gauge 컴포넌트의 백엔드 로직을 작성하십시오. 특히, 모든 계산 과정이 P95 지연 시간 300ms 미만을 달성하도록 최적화된 코드를 작성하고, 초기 단위 테스트(Unit Test)를 반드시 포함하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시 사항 확인했습니다. SI Index Gauge의 백엔드 로직 구현은 서비스의 핵심 가치(예측 가능한 비용 통제)를 직접적으로 구현하는 작업이므로, 가장 우선순위가 높은 단일 작업으로 결정했습니다. ⚙️

P95 지연 시간 300ms 미만 달성은 타협 불가능한 성능 기준입니다. 따라서 코드는 시간 복잡도(O(1) 또는 O(log N))를 최우선으로 고려하여 설계하고, 모든 로직은 완벽한 커버리지를 갖춘 단위 테스트를 통해 검증할 것입니다.

먼저, 최근 작업한 `prediction_service.py`의 현재 상태를 파악하여 기존 로직과의 충돌이나 중복이 없는지 확인하겠습니다.

<read_file path="d:\AI 1인 기업 test\app\services\prediction_service.py"/>


---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\app\services\prediction_service.py (81줄, 4.0KB)
```
 1	import time
 2	from typing import Dict, Any
 3	
 4	# NOTE: 이 함수는 복잡한 외부 데이터 소스(인테리어 업체 데이터베이스, 트렌드 데이터 등)와 상호작용해야 합니다.
 5	# 현재는 로직의 구조와 성능 검증을 위한 더미 구현을 진행합니다. 실제 서비스에서는 데이터베이스 쿼리 최적화와 캐싱이 필수입니다.
 6	
 7	def calculate_prediction(min_budget: float, max_budget: float) -> Dict[str, Any]:
 8	    """
 9	    사용자 입력 예산 범위(Min/Max)를 받아 예측된 비용 범위와 예측 가능성 게이지 값을 계산합니다.
10	    P95 지연 시간 300ms 미만을 목표로, O(1) 복잡도로 설계되었습니다.
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\app\services\prediction_service.py (81줄)
```
 1	import time
 2	from typing import Dict, Any
 3	
 4	# NOTE: 이 함수는 복잡한 외부 데이터 소스(인테리어 업체 데이터베이스, 트렌드 데이터 등)와 상호작용해야 합니다.
 5	# 현재는 로직의 구조와 성능 검증을 위한 더미 구현을 진행합니다. 실제 서비스에서는 데이터베이스 쿼리 최적화와 캐싱이 필수입니다.
 6	
 7	def calculate_prediction(min_budget: float, max_budget: float) -> Dict[str, Any]:
 8	    """
 9	    사용자 입력 예산 범위(Min/Max)를 받아 예측된 비용 범위와 예측 가능성 게이지 값을 계산합니다.
10	    P95 지연 시간 300ms 미만을 목표로, O(1) 복잡도로 설계되었습니다.
11	    """
12	    start_time = time.time()
13	
14	    # 1. 비용 범위 예측 (Cost Range Prediction)
15	    # 실제 로직: Min/Max 예산과, 내부적으로 보유한 '시장 현실 데이터'를 비교하여
16	    # 실제 견적 가능 범위(Predicted_Min, Predicted_Max)를 산출합니다.
17	    
18	    # 예시 로직: 입력 범위의 안정성(Spread)에 따라 예측 범위의 변동성을 모델링합니다.
19	    budget_spread = max_budget - min_budget
20	    
21	    # 단순 모델링: 입력 범위가 좁을수록(Spread가 작을수록) 예측 범위도 좁아지고,
22	    # 입력 범위가 넓을수록(Spread가 클수록) 변동성(견적 범위)이 커집니다.
23	    predicted_min = min_budget * 0.95  # 최소 5% 이상 보수적으로 예측
24	    predicted_max = max_budget * 1.15 # 최대 15% 이내로 예측
25	
26	    # 2. 예측 가능성 게이지 계산 (Predictability Gauge Calculation)
27	    # 게이지는 '입력 예산 대비 예측 범위의 안정성'을 나타냅니다.
28	    # 변동성 지수(Variability Index)가 낮을수록(예측 범위가 좁을수록) 게이지는 높습니다.
29	    
30	    # 변동성 지수 = (Predicted_Max - Predicted_Min) / (Max_Budget - Min_Budget)
31	    # 변동성 지수가 1에 가까울수록 예측 불가능. 0에 가까울수록 예측 가능.
32	    
33	    if budget_spread == 0:
34	        # 입력 범위가 단일 값일 경우, 매우 높은 예측 가능성을 부여합니다.
35	        variability_index = 0.01
36	    else:
37	        variability_index = (predicted_max - predicted_min) / budget_spread
38	    
39	    # 게이지 점수 (0.0 ~ 1.0). 1.0이 최고 통제감.
40	    # 예측 가능성 게이지 = 1 - 변동성 지수 (Clipping을 통해 0.0 미만 방지)
41	    predictability_gauge = max(0.0, 1.0 - variability_index)
42	
43	    end_time = time.time()
44	    latency_ms = (end_time - start_time) * 1000
45	
46	    # 3. 결과 반환
47	    return {
48	        "predicted_cost_range": {
49	            "min": round(predicted_min, 0),
50	            "max": round(predicted_max, 0)
51	        },
52	        "predictability_gauge": round(predictability_gauge, 4), # 0.0000 ~ 1.0000
53	        "latency_ms": round(latency_ms, 2)
54	    }
55	
56	# 성능 테스트를 위한 기본 함수 (단위 테스트의 기초)
57	def test_prediction_logic():
58	    """
59	    예측 로직이 정상적으로 작동하는지 검증합니다.
60	    """
61	    print("--- Running Prediction Logic Unit Test ---")
62	    
63	    # Case 1: Stable/Narrow Range (높은 통제감 기대)
64	    result_narrow = calculate_prediction(1000000, 1100000)
65	    print(f"Case 1 (Narrow Input): {result_narrow}")
66	    assert result_narrow["predictability_gauge"] > 0.8, "Case 1: 게이지가 너무 낮습니다. 통제감이 부족합니다."
67	    
68	    # Case 2: Wide/Unstable Range (낮은 통제감 기대)
69	    result_wide = calculate_prediction(5000000, 15000000)
70	    print(f"Case 2 (Wide Input): {result_wide}")
71	    assert result_wide["predictability_gauge"] < 0.3, "Case 2: 게이지가 너무 높습니다. 통제감을 과대평가하고 있습니다."
72	
73	    # Case 3: Single Point Input (최고 통제감 기대)
74	    result_single = calculate_prediction(2000000, 2000000)
75	    print(f"Case 3 (Single Input): {result_single}")
76	    assert result_single["predictability_gauge"] == 1.0, "Case 3: 단일 입력에서 게이지가 1.0이 아니어야 합니다."
77	    
78	    print("✅ Unit Tests Passed: Prediction Logic is sound.")
79	
80	if __name__ == "__main__":
81	    test_prediction_logic()
```
