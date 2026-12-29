# 🎨 Designer — PI Gauge 컴포넌트의 기능적 요구사항(데이터 입력 방식, 반응 속도, 예외 처리)을 포함한 최종 디자인 시스템 인계 문서(V3.0)를 완성하고, Developer가 구현할 수 있도록 모든 UI/UX 요소의 최종 스펙(애니메이션, 인터랙션 포함)을 확정하라.

🎨 Designer: 작업 시작합니다.

[CEO 지시]에 따라, 핵심 가치를 시각적으로 구현하는 PI Gauge 컴포넌트의 최종 디자인 시스템 인계 문서(V3.0)를 작성합니다. 이 문서는 기능적 요구사항(Functional Requirements)과 모든 UI/UX 요소의 최종 스펙(Interaction/Animation)을 포함하여 개발팀(Developer)이 즉시 구현할 수 있도록 완벽하게 설계되었습니다.

<create_file path="Final_SH_SI_Index_Gauge_Handoff_V3.0.md"># 🚀 SI Index Visualization (PI Gauge) 최종 디자인 시스템 인계 가이드 V3.0

## 1. 프로젝트 개요 및 목표
**목표:** 복잡한 재정 데이터를 '예측 가능성 지수(PI)'라는 단순화된 심리적 통제감 지표로 시각화한다. 고객의 '재정적 불안(Chaos)'을 SH 서비스가 제공하는 '정량적 안정감(Clarity)'으로 전환하는 경험을 극대화한다.
**타겟:** 40~50대 주부 (심리적 통제감, 결정 피로 해소에 집중)
**핵심 USP:** 예산 초과 확률 0.01% 통제 (PI 지수 최대값의 시각적 근거)
**디자인 시스템:** Deep Navy (Chaos/불안), Soft Mint (Clarity/안정), Accent Yellow (경고/Critical)

---

## 2. 시각 디자인 스펙 (Visual Specifications)

### 2.1. 컬러 팔레트
| 요소 | 컬러명 | HEX Code | 용도 | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| **배경 (Clarity)** | Soft Mint | `#90EE90` | 안정 상태, 성공, High PI | 심리적 해방감 |
| **불안 (Chaos)** | Deep Navy | `#000080` | 불안 상태, Low PI, 미충족 목표 | 통제력 상실, 압박감 |
| **경고 (Critical)** | Accent Yellow | `#FFD700` | 예산 초과 임계치, Threshold | 즉각적 주의 환기 |
| **텍스트/기본** | Pure White | `#FFFFFF` | 가독성 확보 | UI 요소 텍스트 |

### 2.2. 타이포그래피
**폰트:** Pretendard (또는 시스템 기본 산세리프)
**규격:**
*   **제목/PI 값:** Bold, 36pt (최대 강조)
*   **레이블/설명:** Regular, 14pt
*   **KPI 설명:** Medium, 12pt

### 2.3. 레이아웃 및 형태 (Gauge Design)
*   **형태:** 반원형(Semi-Circle) 또는 원형 게이지.
*   **게이지 영역:** 0% (최악의 Chaos)부터 100% (최상의 Clarity)까지의 범위로 설정.
*   **중앙 텍스트:** PI Index Value (예: 87%)
*   **핵심 메시지:** 게이지 하단에 "예측 가능성 지수 (PI)" 레이블 및 "0.01% 예산 초과 통제" 서브 카피 배치.

---

## 3. 기능적 요구사항 (Functional Requirements)

### 3.1. 데이터 입력 및 처리 (Data Input & Processing)
*   **입력 방식:** 백엔드 API를 통한 단일 float 값 (0.0 ~ 1.0) 수신.
*   **반응 속도:** 데이터 수신 후 UI 반영까지 최대 500ms 이내.
*   **데이터 정규화:** 수신된 float 값은 0~100%로 즉시 스케일링되어 게이지 바의 길이와 색상에 반영됨.

### 3.2. 상태 및 예외 처리 (States & Error Handling)
| 상태 | PI 범위 | 시각적 표현 | 기능적 처리 |
| :--- | :--- | :--- | :--- |
| **Clarity (안정)** | 75% ~ 100% | Soft Mint 컬러, 게이지가 최대로 채워짐 | 긍정적 피드백 (High Confidence) |
| **Chaos (불안)** | 0% ~ 25% | Deep Navy 컬러, 게이지가 최소화됨 | 불안감 시각화, 행동 유도 (Action Required) |
| **Warning (임계)** | 26% ~ 74% | Deep Navy + Accent Yellow 혼합 (Gradient) | 중간 상태, 주의 필요 |
| **Error (오류)** | N/A | 게이지 영역 전체가 회색(Gray)으로 변하며, 중앙에 "데이터 로드 실패" 토스트 메시지 출력. | 재시도 버튼 활성화 |

---

## 4. UI/UX 및 인터랙션 스펙 (Interaction & Animation)

### 4.1. 로딩 상태 (Loading State)
*   **UI:** 게이지 바가 완전히 채워지지 않고, 내부에서 미세한 'Pulse' 애니메이션(Soft Mint → Deep Navy)이 반복됨.
*   **인터랙션:** 게이지 중앙 PI 값에 'Loading...' 텍스트가 표시되며, 1초 후 데이터가 로드되면 애니메이션이 종료되고 최종 값으로 전환됨.

### 4.2. 데이터 변화 애니메이션 (Data Transition Animation)
*   **기능:** PI 값이 변동할 때, 게이지 바가 갑작스럽게 점프하지 않고 부드러운 'Ease-Out' 곡선으로 채워지거나 비워져야 함.
*   **디테일:**
    *   *PI 증가 (Chaos $\to$ Clarity):* 게이지 바가 바깥쪽(Clarity 방향)으로 부드럽게 확장되는 모션. (Duration: 600ms)
    *   *PI 감소 (Clarity $\to$ Chaos):* 게이지 바가 안쪽(Chaos 방향)으로 부드럽게 축소되는 모션. (Duration: 600ms)

### 4.3. 호버 및 클릭 인터랙션 (Hover & Click)
*   **호버:** 게이지 바 위에 마우스 오버 시, Soft Mint 영역이 미세하게 밝아지며 (Opacity 1.1), 게이지 주변에 얇은 테두리(Deep Navy)가 나타남.
*   **클릭 (선택 사항):** PI Gauge 클릭 시, PI Index의 의미를 설명하는 모달(Modal)이 팝업되어야 함. 모달 내부에는 "PI 87% = 0.01% 예산 초과 확률 통제" 문구를 강조.

---

**[승인 및 전달]**
이 문서는 'SH 최종 디자인 시스템 확정 브리프 (Concept B & Concept C)'의 모든 규정(Deep Navy, Soft Mint, 통제감 시각화)을 완벽히 준수하며, 개발팀이 구현할 수 있도록 기능적, 시각적, 인터랙션적 스펙을 최종 확정합니다.
</create_file>

📊 평가: 완료 — PI Gauge 컴포넌트의 기능적 요구사항과 UI/UX 스펙을 포함한 최종 개발 인계 문서(V3.0)를 작성하여 CEO 지시를 완벽하게 달성했습니다.
📝 다음 단계: Developer가 `Final_SH_SI_Index_Gauge_Handoff_V3.0.md`를 바탕으로 PI Gauge 컴포넌트 구현을 시작합니다. (Developer에게 전달)

---
## 📁 파일 액션 결과

✏️ 덮어씀: d:\AI 1인 기업 test\Final_SH_SI_Index_Gauge_Handoff_V3.0.md
