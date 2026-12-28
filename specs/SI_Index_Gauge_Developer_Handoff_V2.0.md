# 🟢 SI Index Gauge 최종 개발자 인계 스펙 (V2.0)

## 🎯 1. 목표 및 핵심 가치
**목표:** 핵심 USP인 '예산 초과 확률 0.01% 통제'를 시각적 안정성 지표(SI Index)로 완벽히 구현하여, 고객의 재정적 불안(Chaos)을 정량적 통제감(Clarity)으로 전환시킨다.
**타겟:** 40~50대 주부 (재정적 불확실성 및 통제감에 민감)
**KPI 연관성:** 사용자의 신뢰도 및 서비스 지속률(Retention Rate) 증대.

## 🎨 2. 디자인 시스템 스펙 (Visual Specs)

### 2.1. 색상 팔레트
| 역할 | 색상 이름 | HEX Code | 용도 |
| :--- | :--- | :--- | :--- |
| **Clarity (안정)** | Sage Green (주요) | #4A7C59 | 안정성 지수(SI)가 높을 때 (0.01% 통제 달성) |
| **Caution (주의)** | Amber Warning | #FFC300 | SI가 중간 수준일 때 (통제 영역에 근접) |
| **Chaos (불안)** | Terracotta Red | #C7403C | SI가 낮을 때 (예산 초과 위험 높음) |
| **Background** | Off-White | #F8F8F8 | 전체 배경 |
| **Text** | Deep Gray | #333333 | 기본 텍스트 |

### 2.2. 타이포그래피
*   **헤드라인/주요 지표:** Pretendard Bold (Weight 700) - 숫자 강조를 위한 Sans-serif.
*   **서브 텍스트:** Pretendard Regular (Weight 400) - 가독성 확보.
*   **폰트 크기:** SI Value (48px / H1), Label (16px / P).

### 2.3. 컴포넌트 구성 (Gauge Structure)
*   **Gauge Type:** Circular Progress Gauge (원형 진행 바).
*   **구성 요소:**
    1.  **SI Value Display:** 현재 안정성 지수 값 (예: 99.99%).
    2.  **Unit Label:** 통제 단위 명시 (예: % 통제).
    3.  **Gauge Arc:** 현재 통제 수준을 표시하는 곡선 영역.
    4.  **Threshold Indicator:** 0.01% 임계값 지점 (고정된 기준점).

## ⚙️ 3. 기능적/상호작용 스펙 (Functional Specs)

### 3.1. 데이터 흐름 및 로직
*   **입력 데이터:** `current_budget_variance` (현재 예산 변동률)
*   **계산 로직:**
    *   `SI Index` = `1 - (current_budget_variance / Max_Allowed_Variance)`
    *   **Clarity 상태 (SI >= 0.99):** Sage Green 적용. (0.01% 통제 달성)
    *   **Caution 상태 (0.5 <= SI < 0.99):** Amber Warning 적용. (통제 위험 감지)
    *   **Chaos 상태 (SI < 0.5):** Terracotta Red 적용. (통제권 상실 위험)
*   **최소/최대 값:** SI Index는 0.00부터 1.00까지 변화하며, 0.01% 통제는 0.99 이상을 의미한다.

### 3.2. 애니메이션 및 상태 변화 (Interaction)
*   **초기 로딩:** Gauge Arc가 0부터 현재 SI 값까지 부드럽게 채워지는 애니메이션 (Duration: 800ms).
*   **데이터 업데이트 (Live):** SI 값이 실시간으로 변동할 경우, Arc와 색상이 200ms 이내에 부드럽게 전환되어야 한다.
*   **Hover State:** Gauge 전체를 Hover 할 경우, SI Value Display에 작은 툴팁이 나타나 '현재 통제 영역'을 설명한다.

## 🖥️ 4. 반응형 가이드 (Responsiveness)
*   **Desktop (1280px+):** Full Gauge Display. SI Value 폰트 크기 48px.
*   **Tablet (768px - 1279px):** Gauge 크기 축소, SI Value 폰트 크기 36px.
*   **Mobile (<= 767px):** Gauge 크기 최적화, SI Value 폰트 크기 28px. 최소한의 공간에서 핵심 메시지(SI Value, 색상)가 명확하게 인지되어야 한다.

**최종 확인:** 본 스펙은 V2.0 디자인 시스템을 엄격히 준수하며, 개발팀이 곧바로 구현할 수 있도록 모든 시각적, 기능적 요소를 정의하였습니다.