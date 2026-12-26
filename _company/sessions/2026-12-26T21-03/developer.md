# 💻 코다리 — SI Index Gauge의 '예산 초과 확률 0.01% 통제' 핵심 로직을 FastAPI 백엔드에 통합하고, P95 < 300ms 성능 기준을 만족하도록 코드를 작성 및 검증하십시오. 이 로직의 입력/출력에 대한 명확한 데이터 계약(Data Contract) 정의를 최우선으로 완료하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 확인했습니다. '예산 초과 확률 0.01% 통제' 핵심 로직을 FastAPI 백엔드에 통합하고 P95 < 300ms 성능 목표를 충족하며, 무엇보다 명확한 데이터 계약(Data Contract)을 정의하는 것이 최우선 과제입니다.

코드 한 줄도 그냥 넘기지 않습니다. 기존 로직의 구조와 데이터 흐름을 먼저 완벽히 파악해야 새로운 로직이 기존 시스템을 깨뜨리지 않습니다. ⚙️

가장 먼저, 핵심 로직이 담겨 있는 `si_logic.py` 파일을 읽어보겠습니다. 데이터 계약을 정의하기 전에 현재 입력과 출력 구조를 확인해야 합니다.

<read_file path="d:\AI 1인 기업 test\mvp_landing_page\backend\si_logic.py"/>

📊 평가: 진행중 — 기존 로직 구조를 파악해야 데이터 계약과 성능 최적화 계획을 수립할 수 있습니다.
📝 다음 단계: 파일 내용을 검토하여 현재 데이터 계약을 분석하고, 0.01% 통제 로직을 위한 명확한 입력/출력 스키마를 정의한 후 코드를 작성하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\mvp_landing_page\backend\si_logic.py (42줄, 1.4KB)
```
 1	from typing import Dict, Any
 2	
 3	# 0.01% 예산 초과 통제 로직을 담당하는 모듈
 4	def calculate_si_index_state(budget_variance: float) -> Dict[str, Any]:
 5	    """
 6	    예산 편차율을 기반으로 SI Index Gauge의 상태를 계산합니다.
 7	
 8	    Args:
 9	        budget_variance: 실제 예산 대비 편차율 (0.01% 이하가 이상적)
10	
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\mvp_landing_page\backend\si_logic.py (42줄)
```
 1	from typing import Dict, Any
 2	
 3	# 0.01% 예산 초과 통제 로직을 담당하는 모듈
 4	def calculate_si_index_state(budget_variance: float) -> Dict[str, Any]:
 5	    """
 6	    예산 편차율을 기반으로 SI Index Gauge의 상태를 계산합니다.
 7	
 8	    Args:
 9	        budget_variance: 실제 예산 대비 편차율 (0.01% 이하가 이상적)
10	
11	    Returns:
12	        상태 정보 딕셔너리 (status: 'Chaos' | 'Clarity' | 'Transition', index_value: float)
13	    """
14	    # 0.01% = 0.0001
15	    MAX_ACCEPTABLE_VARIANCE = 0.0001 
16	
17	    if budget_variance <= MAX_ACCEPTABLE_VARIANCE:
18	        # 예산 통제 완벽 달성 (Clarity)
19	        return {
20	            "status": "Clarity",
21	            "index_value": 100.0,
22	            "message": "완벽 통제: 예산 편차율 0.01% 이내."
23	        }
24	    elif budget_variance < 0.005: # 예시로 0.5% 이내를 Transition으로 설정
25	        # 통제 과정 중 (Transition)
26	        return {
27	            "status": "Transition",
28	            "index_value": 50.0,
29	            "message": "통제 과정 중: 예산 편차율 관리 필요."
30	        }
31	    else:
32	        # 예산 초과 위험 (Chaos)
33	        return {
34	            "status": "Chaos",
35	            "index_value": 0.0,
36	            "message": "위험 구간: 예산 초과 확률 증가."
37	        }
38	
39	# 테스트 로직 (예: 0.00005 -> Clarity)
40	# print(calculate_si_index_state(0.00005)) 
41	# 테스트 로직 (예: 0.001 -> Chaos)
42	# print(calculate_si_index_state(0.001))
```
