# 💻 코다리 — PI Index Gauge 컴포넌트 및 Core Matching API의 기술 명세(Final_SH_SI_Index_Gauge_Handoff_V2.0.md, Final_SIIndex_Signoff_Brief.md 참고)를 기반으로, P95 < 300ms 성능 목표를 만족시키는 핵심 로직(`predicted_budget_deviation_risk` 계산 및 API 엔드포인트)의 구현을 시작하고, 단위 테스트(Unit Test)를 작성하여 구조적 안정성을 확보하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. P95 < 300ms 목표를 만족시키면서 `predicted_budget_deviation_risk` 로직과 API 엔드포인트를 구현하고 단위 테스트로 구조적 안정성을 확보하는 것이 최우선입니다.

현재 작업 파일(`schemas.py`, `main.py`)을 확인한 결과, 백엔드 API 구현 단계임을 명확히 알 수 있습니다. 로직을 구현하기 전에 현재 데이터 스키마와 API 구조를 먼저 검토하여 기존 코드를 깨뜨리지 않고 핵심 로직을 삽입할 계획입니다.

먼저, 데이터 구조를 정의하고 있는 `schemas.py` 파일을 읽어보겠습니다.

<read_file path="C:\Users\ssaho\project\core_matching\api\schemas.py"/>
📊 평가: 진행중 — 핵심 로직 구현 전, 기존 데이터 스키마 및 API 구조를 파악하는 단계입니다.
📝 다음 단계: `main.py` 파일을 읽어 API 엔드포인트의 현재 구조와 의존성을 파악하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: ~\project\core_matching\api\schemas.py (28줄, 1.1KB)
```
 1	# Core Matching API Schemas
 2	
 3	from pydantic import BaseModel
 4	from typing import List, Optional
 5	
 6	# PI Index Gauge 입력 데이터 스키마
 7	class UserInput(BaseModel):
 8	    """
 9	    사용자의 초기 니즈 및 재정적 상태를 정의하는 입력 데이터.
10	    Chaos 상태를 반영하며, 매칭 알고리즘의 가중치 계산에 사용됨.
...
```

[시스템: read_file 결과]
파일: ~\project\core_matching\api\schemas.py (28줄)
```
 1	# Core Matching API Schemas
 2	
 3	from pydantic import BaseModel
 4	from typing import List, Optional
 5	
 6	# PI Index Gauge 입력 데이터 스키마
 7	class UserInput(BaseModel):
 8	    """
 9	    사용자의 초기 니즈 및 재정적 상태를 정의하는 입력 데이터.
10	    Chaos 상태를 반영하며, 매칭 알고리즘의 가중치 계산에 사용됨.
11	    """
12	    desired_change_type: str  # e.g., "functional", "emotional", "budget_constrained"
13	    budget_range: str        # e.g., "low", "medium", "high"
14	    initial_stress_level: float = 0.0 # 초기 '혼돈' 상태 (0.0 ~ 1.0)
15	
16	# 매칭 결과 출력 데이터 스키마
17	class MatchingResult(BaseModel):
18	    """
19	    Core Matching API가 반환하는 매칭 결과. Clarity 상태를 반영한다.
20	    """
21	    matched_interior_style_id: str
22	    suggested_budget_tier: str # e.g., "Tier 1 (0.01% 통제)", "Tier 2", "Tier 3"
23	    predicted_budget_deviation_risk: float # 예산 초과 확률 (0.0 ~ 1.0). 핵심 지표.
24	    pi_index_score: float # 최종 통제감 점수
25	    transition_narrative: str # Chaos -> Clarity 전환을 설명하는 텍스트
26	
27	class APIRequest(BaseModel):
28	    user_input: UserInput
```
