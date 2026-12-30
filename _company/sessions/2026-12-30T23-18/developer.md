# 💻 코다리 — Designer가 정의할 '90% 미만 준수율' 등의 특정 임계값(Threshold)에 대해 BCM 로직이 오류 없이 해당 상태를 정확하게 계산하고, 이 정보를 Designer가 요구하는 형식으로 외부에 보고할 수 있도록 코어 로직을 수정 및 검증하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. BCM 로직이 Designer가 정의한 'Grounded Clarity' 기반의 임계값(90%, 80%)을 정확히 계산하고, 이 상태를 외부 보고 형식에 맞게 출력할 수 있도록 코어 로직을 수정하고 검증하는 것이 최우선 목표입니다. 코드 안정성 확보가 핵심이니까요. ⚙️

새로운 임계값 로직을 추가하기 전에, 기존 `budget_control_module.py`의 현재 `calculateSIIndex` 함수와 예외 처리 구조를 먼저 파악해야 합니다. 기존 로직에 어떤 가정이 깔려 있는지 알아야, 새로운 조건부 로직을 안전하게 삽입할 수 있습니다.

먼저, 코어 모듈을 읽겠습니다.

<read_file path="d:\AI 1인 기업 test\src\modules\budget_control_module.py"/>

📊 평가: 진행중 — 기존 로직의 분석을 통해 임계값 검증 로직을 추가할 예정입니다.
📝 다음 단계: `budget_control_module.py`의 내용을 분석하여, 필요한 상태(State) 반환 로직을 구현하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\modules\budget_control_module.py (93줄, 4.0KB)
```
 1	from typing import Dict, Union, Optional
 2	import math
 3	
 4	class BudgetControlModule:
 5	    """
 6	    Budget Control Module (BCM): SI Index Gauge 계산의 핵심 로직.
 7	    극한값 시나리오(0원, 오버런)에 대한 0% 오류율을 목표로 설계되었습니다.
 8	    """
 9	    
10	    # 예산 준수율 목표: 95% (정량적 통제감)
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\modules\budget_control_module.py (93줄)
```
 1	from typing import Dict, Union, Optional
 2	import math
 3	
 4	class BudgetControlModule:
 5	    """
 6	    Budget Control Module (BCM): SI Index Gauge 계산의 핵심 로직.
 7	    극한값 시나리오(0원, 오버런)에 대한 0% 오류율을 목표로 설계되었습니다.
 8	    """
 9	    
10	    # 예산 준수율 목표: 95% (정량적 통제감)
11	    TARGET_COMPLIANCE_RATE = 0.95
12	
13	    def __init__(self):
14	        pass
15	
16	    def _calculate_estimated_cost(self, level: str, base_budget: float) -> float:
17	        """
18	        서비스 수준(level)에 따른 예상 비용을 계산합니다.
19	        [WHY] 단순 합산이 아닌, 정량적 통제감을 위해 단계별 비용 변동을 적용합니다.
20	        """
21	        if base_budget <= 0:
22	            return 0.0
23	        
24	        # 단계별 비용 계수 (예시: Basic=1x, Standard=1.5x, Advanced=2.5x)
25	        level_factors = {
26	            "basic": 1.0,
27	            "standard": 1.5,
28	            "advanced": 2.5
29	        }
30	        
31	        factor = level_factors.get(level.lower(), 1.0)
32	        return base_budget * factor
33	
34	    def calculate_si_index(self, total_budget: float, service_levels: Dict[str, float]) -> Dict[str, Union[float, str]]:
35	        """
36	        핵심 SI Index 계산 함수.
37	        @param total_budget: 전체 가용 예산.
38	        @param service_levels: 각 서비스 레벨별 예상 지출액 {level: cost}.
39	        @return: SI Index와 준수율 상태를 담은 딕셔너리.
40	        [WHY] 모든 외부 입력에는 가드를 걸어 0% 오류율을 확보합니다.
41	        """
42	        
43	        # 🐛 극한값 입력 가드: None, 음수, 비정상적 값 처리
44	        if total_budget is None or total_budget < 0:
45	            raise ValueError("Total budget must be a non-negative number.")
46	        
47	        total_expenses = sum(service_levels.values())
48	        
49	        # 🐛 극한값 입력 가드: 지출값 처리
50	        if total_expenses is None or total_expenses < 0:
51	            raise ValueError("Total expenses must be a non-negative number.")
52	
53	        # 1. 예산 준수율 (Compliance Rate) 계산
54	        # 예산이 0인 경우를 포함하여 0으로 나누는 것을 방지
55	        if total_budget == 0:
56	            compliance_rate = 0.0 if total_expenses > 0 else 1.0
57	        else:
58	            compliance_rate = min(1.0, total_expenses / total_budget) # 최대 1.0으로 제한
59	
60	        # 2. SI Index 계산 (통제감 지표)
61	        # SI Index = Compliance Rate * (1 - Deviation)
62	        # Deviation: (1 - Target Compliance Rate) / Compliance Rate. (복잡도 조절 필요)
63	        
64	        # 통제감 지표(SI Index)는 0과 1 사이의 값을 가지도록 정규화합니다.
65	        # 1.0: 완벽한 통제 (예산 초과 없음)
66	        # 0.0: 통제 불능 (예산 초과 또는 0원 예산에 지출 발생)
67	        
68	        if compliance_rate >= self.TARGET_COMPLIANCE_RATE:
69	            si_index = 1.0 # 목표치 이상이면 최대 통제감 부여
70	        elif compliance_rate > 0:
71	            # 목표치 미달 시, 통제감 감소 (비례적으로 감소)
72	            # 예: 95% 달성 -> 1.0. 50% 달성 -> 0.5
73	            si_index = compliance_rate / self.TARGET_COMPLIANCE_RATE
74	        else:
75	            # 0% 준수율 (예: 예산 0원인데 지출 발생) -> 통제 불능
76	            si_index = 0.0 
77	
78	        return {
79	            "si_index": round(si_index, 4),
80	            "compliance_rate": round(compliance_rate, 4),
81	            "total_expenses": total_expenses,
82	            "budget_status": "OVERRUN" if total_expenses > total_budget else "ON_TRACK"
83	        }
84	
85	# --- 극한값 테스트용 예시 함수 (실제 서비스 레벨 시뮬레이션) ---
86	    def simulate_service_levels(self, base_budget: float, levels: list[str]) -> Dict[str, float]:
87	        """
88	        다양한 서비스 수준을 기반으로 예상 지출을 시뮬레이션합니다.
89	        """
90	        simulated_expenses = {}
91	        for level in levels:
92	            simulated_expenses[level] = self._calculate_estimated_cost(level, base_budget)
93	        return simulated_expenses
```
