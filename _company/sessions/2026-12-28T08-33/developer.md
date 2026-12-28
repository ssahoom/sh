# 💻 코다리 — Designer로부터 전달받은 V2.0 최종 스펙을 기반으로 'SIIndexGauge' 컴포넌트의 코딩 작업을 즉시 착수하십시오. 핵심 USP인 '0.01% 예산 통제' 로직 구현과 함께, 성능 목표(P95 < 300ms) 달성을 위한 초기 최적화 작업을 최우선으로 진행하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. Designer가 전달한 V2.0 스펙은 이미 `d:\AI 1인 기업 test\specs\SI_Index_Gauge_Developer_Handoff_V2.0.md`에 반영된 상태입니다.

핵심은 '0.01% 예산 통제'라는 USP를 정량적으로 시각화하는 컴포넌트(`SIIndexGauge`)를 구현하는 것입니다. 동시에 P95 < 300ms 성능 목표를 충족시키기 위해 초기 최적화 방안을 설계하는 것이 가장 중요합니다.

코딩에 들어가기 전에, 스펙이 정확히 어떤 로직을 요구하는지 다시 한번 확인하고, 프로젝트 구조를 파악하여 컴포넌트를 어디에 위치시킬지 결정하겠습니다.

### ⚙️ 작업 계획
1.  **스펙 검토:** 최종 스펙 파일 내용을 다시 읽어 'SI Index' 계산 로직의 입력값과 출력값 정의를 명확히 합니다.
2.  **프로젝트 탐색:** 컴포넌트를 배치할 `src` 디렉토리 구조를 파악합니다.
3.  **구현 착수:** TypeScript 기반의 `SIIndexGauge` 컴포넌트와 핵심 계산 로직을 분리하여 구현합니다.

먼저, 스펙 파일 내용과 프로젝트 구조를 확인하겠습니다.

<read_file path="d:\AI 1인 기업 test\specs\SI_Index_Gauge_Developer_Handoff_V2.0.md"/>
<list_files path="d:\AI 1인 기업 test\src"/>

📊 평가: 진행중 — 스펙 및 파일 구조 검토 후 컴포넌트 구현을 시작해야 합니다.
📝 다음 단계: SIIndexGauge 컴포넌트의 핵심 계산 로직을 구현할 파일 구조를 결정하고 코딩을 시작합니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\specs\SI_Index_Gauge_Developer_Handoff_V2.0.md (53줄, 3.4KB)
```
 1	# 🟢 SI Index Gauge 최종 개발자 인계 스펙 (V2.0)
 2	
 3	## 🎯 1. 목표 및 핵심 가치
 4	**목표:** 핵심 USP인 '예산 초과 확률 0.01% 통제'를 시각적 안정성 지표(SI Index)로 완벽히 구현하여, 고객의 재정적 불안(Chaos)을 정량적 통제감(Clarity)으로 전환시킨다.
 5	**타겟:** 40~50대 주부 (재정적 불확실성 및 통제감에 민감)
 6	**KPI 연관성:** 사용자의 신뢰도 및 서비스 지속률(Retention Rate) 증대.
 7	
 8	## 🎨 2. 디자인 시스템 스펙 (Visual Specs)
 9	
10	### 2.1. 색상 팔레트
...
```
📂 목록: d:\AI 1인 기업 test\src/
```
📁 api/
📁 app/
📁 backend/
📁 components/
📁 pages/
📁 services/
📄 si_logic.py
📁 styles/
📁 types/
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\specs\SI_Index_Gauge_Developer_Handoff_V2.0.md (53줄)
```
 1	# 🟢 SI Index Gauge 최종 개발자 인계 스펙 (V2.0)
 2	
 3	## 🎯 1. 목표 및 핵심 가치
 4	**목표:** 핵심 USP인 '예산 초과 확률 0.01% 통제'를 시각적 안정성 지표(SI Index)로 완벽히 구현하여, 고객의 재정적 불안(Chaos)을 정량적 통제감(Clarity)으로 전환시킨다.
 5	**타겟:** 40~50대 주부 (재정적 불확실성 및 통제감에 민감)
 6	**KPI 연관성:** 사용자의 신뢰도 및 서비스 지속률(Retention Rate) 증대.
 7	
 8	## 🎨 2. 디자인 시스템 스펙 (Visual Specs)
 9	
10	### 2.1. 색상 팔레트
11	| 역할 | 색상 이름 | HEX Code | 용도 |
12	| :--- | :--- | :--- | :--- |
13	| **Clarity (안정)** | Sage Green (주요) | #4A7C59 | 안정성 지수(SI)가 높을 때 (0.01% 통제 달성) |
14	| **Caution (주의)** | Amber Warning | #FFC300 | SI가 중간 수준일 때 (통제 영역에 근접) |
15	| **Chaos (불안)** | Terracotta Red | #C7403C | SI가 낮을 때 (예산 초과 위험 높음) |
16	| **Background** | Off-White | #F8F8F8 | 전체 배경 |
17	| **Text** | Deep Gray | #333333 | 기본 텍스트 |
18	
19	### 2.2. 타이포그래피
20	*   **헤드라인/주요 지표:** Pretendard Bold (Weight 700) - 숫자 강조를 위한 Sans-serif.
21	*   **서브 텍스트:** Pretendard Regular (Weight 400) - 가독성 확보.
22	*   **폰트 크기:** SI Value (48px / H1), Label (16px / P).
23	
24	### 2.3. 컴포넌트 구성 (Gauge Structure)
25	*   **Gauge Type:** Circular Progress Gauge (원형 진행 바).
26	*   **구성 요소:**
27	    1.  **SI Value Display:** 현재 안정성 지수 값 (예: 99.99%).
28	    2.  **Unit Label:** 통제 단위 명시 (예: % 통제).
29	    3.  **Gauge Arc:** 현재 통제 수준을 표시하는 곡선 영역.
30	    4.  **Threshold Indicator:** 0.01% 임계값 지점 (고정된 기준점).
31	
32	## ⚙️ 3. 기능적/상호작용 스펙 (Functional Specs)
33	
34	### 3.1. 데이터 흐름 및 로직
35	*   **입력 데이터:** `current_budget_variance` (현재 예산 변동률)
36	*   **계산 로직:**
37	    *   `SI Index` = `1 - (current_budget_variance / Max_Allowed_Variance)`
38	    *   **Clarity 상태 (SI >= 0.99):** Sage Green 적용. (0.01% 통제 달성)
39	    *   **Caution 상태 (0.5 <= SI < 0.99):** Amber Warning 적용. (통제 위험 감지)
40	    *   **Chaos 상태 (SI < 0.5):** Terracotta Red 적용. (통제권 상실 위험)
41	*   **최소/최대 값:** SI Index는 0.00부터 1.00까지 변화하며, 0.01% 통제는 0.99 이상을 의미한다.
42	
43	### 3.2. 애니메이션 및 상태 변화 (Interaction)
44	*   **초기 로딩:** Gauge Arc가 0부터 현재 SI 값까지 부드럽게 채워지는 애니메이션 (Duration: 800ms).
45	*   **데이터 업데이트 (Live):** SI 값이 실시간으로 변동할 경우, Arc와 색상이 200ms 이내에 부드럽게 전환되어야 한다.
46	*   **Hover State:** Gauge 전체를 Hover 할 경우, SI Value Display에 작은 툴팁이 나타나 '현재 통제 영역'을 설명한다.
47	
48	## 🖥️ 4. 반응형 가이드 (Responsiveness)
49	*   **Desktop (1280px+):** Full Gauge Display. SI Value 폰트 크기 48px.
50	*   **Tablet (768px - 1279px):** Gauge 크기 축소, SI Value 폰트 크기 36px.
51	*   **Mobile (<= 767px):** Gauge 크기 최적화, SI Value 폰트 크기 28px. 최소한의 공간에서 핵심 메시지(SI Value, 색상)가 명확하게 인지되어야 한다.
52	
53	**최종 확인:** 본 스펙은 V2.0 디자인 시스템을 엄격히 준수하며, 개발팀이 곧바로 구현할 수 있도록 모든 시각적, 기능적 요소를 정의하였습니다.
```

[시스템: list_files 결과]
디렉토리: d:\AI 1인 기업 test\src/
📁 api/
📁 app/
📁 backend/
📁 components/
📁 pages/
📁 services/
📄 si_logic.py
📁 styles/
📁 types/
