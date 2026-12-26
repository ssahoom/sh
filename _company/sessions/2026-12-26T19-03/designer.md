# 🎨 Designer — SI Index Gauge 컴포넌트, 랜딩 페이지 목업(A/B 테스트용) 등 최종 확정된 모든 디자인 자산을 개발자가 즉시 사용할 수 있도록, 모든 상태(Chaos, Transition, Clarity)별 CSS/컴포넌트 스펙과 애니메이션 가이드라인을 상세히 정리한 최종 개발자 핸드오프 문서를 작성하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라 SI Index Gauge 컴포넌트와 A/B 테스트용 랜딩 페이지 목업을 포함한 모든 최종 디자인 자산을 통합하고, 개발자가 즉시 사용할 수 있는 완벽한 최종 개발자 핸드오프 문서를 작성합니다. 이 문서는 색상, 타이포그래피, 컴포넌트 스펙, 애니메이션 가이드라인을 포함한 단일 진실의 출처(Single Source of Truth) 역할을 수행합니다.

<create_file path="specs/SH_Final_Developer_Handoff_V3.0.md"># 🎨 SH 디자인 시스템 및 컴포넌트 최종 개발자 핸드오프 (V3.0)

## 🎯 1. 프로젝트 개요 및 핵심 가치 제안 (USP)
*   **회사 이름:** SH
*   **핵심 메시지:** 불안정성(Chaos)을 정량적 통제감(Clarity)으로 전환하는 예측 가능한 재정적 통제감.
*   **핵심 USP:** 예산 초과 확률 0.01% 통제.
*   **타겟 청중:** 40~50대 주부 (간단 인테리어 니즈 보유)
*   **브랜드 톤:** Stable Calm (정량적, 데이터 기반, 신뢰감)

## 🎨 2. 디자인 토큰 및 컬러 팔레트
모든 디자인은 재정적 상태에 따라 대비되는 두 가지 핵심 색상을 사용합니다.

| 토큰명 | 용도 | HEX Code | RGB Value | 역할/상태 |
| :--- | :--- | :--- | :--- | :--- |
| `--color-clarity` | 통제, 안정, 성공 | `#8FBC8F` | (143, 188, 143) | **Clarity (통제 상태)** |
| `--color-chaos` | 불안, 위험, 초과 | `#D9534F` | (217, 83, 79) | **Chaos (불안 상태)** |
| `--color-neutral-bg` | 기본 배경 | `#F8F9FA` | (248, 249, 250) | 일반 UI 배경 |
| `--color-text-primary` | 기본 텍스트 | `#212529` | (33, 37, 41) | |

## 🖋️ 3. 타이포그래피 시스템
*   **Primary Font:** Spoqa Han Sans Neo (혹은 Noto Sans KR)
*   **Heading Font Weight:** Bold (700)
*   **Body Text Weight:** Regular (400)
*   **H1 Size (Desktop):** 48px; **H1 Size (Mobile):** 32px
*   **H2 Size (Desktop):** 36px; **H2 Size (Mobile):** 24px
*   **Body Text Size (Base):** 16px

## 📊 4. 핵심 컴포넌트: SI Index Visualization (SI Index Gauge)
SI Index Gauge는 사용자의 재정적 상태(Chaos $\to$ Clarity)를 시각적으로 표현하는 핵심 컴포넌트입니다.

### 4.1. 컴포넌트 구조 (Conceptual)
*   **Element:** Circular Gauge/Dial
*   **Structure:** `<GaugeContainer> <IndicatorPointer /> <ScaleMarkings /> <StatusText /> </GaugeContainer>`
*   **State Management:** Prop-driven, `state: 'chaos' | 'transition' | 'clarity'`

### 4.2. 상태별 스펙 및 CSS
| 상태 (State) | 시각적 표현 (Visuals) | CSS Spec | 애니메이션 (Transition) |
| :--- | :--- | :--- | :--- |
| **Chaos (불안)** | 배경 테두리가 `Terracotta Red`로 채워지며, 게이지 바늘이 위험 구간(90% 이상)에 위치. | `--gauge-color: var(--color-chaos);` | **In Transition:** `transition: transform 1.5s cubic-bezier(0.4, 0, 0.2, 1);` (불안정하고 급격한 이동) |
| **Transition (전환)** | 게이지 바늘이 중앙(50%)을 향해 움직이며, 색상이 Red에서 Green으로 점진적으로 혼합됨. | `--gauge-color: linear-gradient(to right, var(--color-chaos), var(--color-clarity));` | **In Transition:** `transition: all 2.5s ease-in-out;` (점진적이고 부드러운 변화) |
| **Clarity (통제)** | 게이지 테두리가 `Sage Green`으로 완전히 채워지며, 바늘이 통제 구간(0-10%)에 위치. | `--gauge-color: var(--color-clarity);` | **In Transition:** `transition: transform 1s ease-out;` (안정적이고 빠른 고정) |

### 4.3. 상세 컴포넌트 CSS (Illustrative)
```css
/* GaugeContainer Base Styles */
.si-gauge {
  width: 300px;
  height: 300px;
  border-radius: 50%;
  position: relative;
  background: conic-gradient(
    var(--color-chaos) 0deg, /* Start at 0% */
    var(--gauge-color) 360deg /* Fill up to current state */
  );
  /* Initial state is Chaos */
  --gauge-color: var(--color-chaos);
  transition: background 1.5s ease-in-out;
}

/* Pointer Animation (Chaos -> Clarity) */
.si-gauge-pointer {
  transform: rotate(calc(var(--percentage) * 3.6deg)); /* 360 deg / 100% */
  transition: transform 1.5s cubic-bezier(0.4, 0, 0.2, 1);
}
```

## 🖼️ 5. 랜딩 페이지 목업 스펙 (A/B Test Mockups)
A/B 테스트 목업은 고객의 재정적 불안(Chaos)을 SH의 정량적 통제감(Clarity)으로 전환하는 스토리텔링에 집중합니다.

### 5.1. 공통 레이아웃 및 컴포넌트
*   **Layout:** Minimalist, High Contrast (Red/Green 대비).
*   **Hero Section:** SI Index Gauge (중앙 배치), 강력한 Chaos $\to$ Clarity 헤드카피 배치.
*   **CTA Button:** Primary (`Clarity`): `var(--color-clarity)`, Secondary (`Chaos`): `var(--color-chaos)` (경고성).

### 5.2. A/B Test 변수 (Copy & Visual Focus)

| 테스트 세트 | 핵심 메시지 (Copy Focus) | 시각적 강조 (Visual Focus) | SI Gauge 활용 |
| :--- | :--- | :--- | :--- |
| **Concept A** | '99% 예측 가능한 비용' (안정성 강조) | 깨끗하고 정돈된 UI, `Clarity` 색상 영역을 넓게 배치. | **Clarity** 상태를 기본으로 보여주며, 위험 예측 시뮬레이션 기능 강조. |
| **Concept B** | '숨겨진 비용, 이제 끝' (불안 해소 강조) | `Chaos` 상태를 전면에 배치 (적색 경고), 불안한 시나리오 제시. | **Chaos** 상태를 시각적으로 극대화하여 문제 제기 후, Service 도입 시 `Transition`으로 전환되는 흐름 강조. |
| **Concept C** | '0.01% 초과 통제' (정량적 통제 강조) | SI Index Gauge를 메인 비주얼로 배치. 데이터와 숫자를 가장 강조. | **Transition** 과정을 정밀하게 보여주며, 통제 가능한 수치(0.01%)를 시각적으로 증명. |

### 5.3. Mobile Responsiveness Spec
*   **Breakpoint:** Max-width: 768px
*   **Layout Change:** 2-column grid $\to$ Single column stack.
*   **SI Gauge:** Diameter reduced from 300px to 200px.
*   **Typography:** H1 scales down to 32px.

---
*문서 최종 검토 완료. 모든 자산의 스펙과 가이드라인이 정의되었습니다.*
</create_file>

📊 평가: 완료 — 모든 최종 디자인 자산(SI Gauge, 랜딩 페이지)에 대한 상세 CSS/컴포넌트 스펙과 애니메이션 가이드라인을 담은 단일 핸드오프 문서를 생성했습니다.
📝 다음 단계: 코다리(Developer) 에이전트에게 이 `specs/SH_Final_Developer_Handoff_V3.0.md` 파일을 전달하여 MVP 개발을 즉시 시작하도록 지시합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\specs\SH_Final_Developer_Handoff_V3.0.md
