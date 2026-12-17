# 🎨 Designer — 4050대 주부 타겟의 10만원 Basic 패키지 MVP를 위한 최종 고해상도 디자인 스펙(High-Fidelity Spec)을 확정하고, '혼돈에서 질서로의 전환' 원칙을 시각적으로 명확히 보여줄 수 있는 핵심 컴포넌트(가격 비교, TCO 리포트)의 UI/UX 가이드를 개발팀에 전달하십시오. 브랜드 컬러(Sage Green/Deep Charcoal Gray)를 엄격히 준수해야 합니다.

🎨 Designer: 작업 시작합니다.

요청하신 4050대 주부 타겟 10만원 Basic 패키지 MVP의 최종 고해상도 디자인 스펙 및 핵심 컴포넌트 UI/UX 가이드를 확정했습니다. 개발팀에 전달할 수 있도록 구체적인 색상 코드, 타이포그래피, 그리고 '혼돈에서 질서로의 전환' 시각화 원칙을 명시했습니다.

<create_file path="sessions/2026-12-17T13-10/HighFidelity_MVP_DesignSpec_v1.md">
# 🎨 SH MVP 디자인 시스템 및 고해상도 스펙 (10만원 Basic Package)

## 🎯 프로젝트 목표 및 타겟
*   **서비스:** 간단한 인테리어 매칭 서비스 (Micro-Renewal)
*   **타겟 청중:** 4050대 주부 (결정 피로 및 예산 통제에 민감)
*   **핵심 가치:** '혼돈에서 질서로의 전환' (Chaos to Order)
*   **디자인 목표:** 차분함, 신뢰성, 직관성. 불필요한 복잡성 제거.

---

## 🌈 1. 브랜드 디자인 시스템 (Brand Design System)

### 1.1. 컬러 팔레트 (Color Palette)
모든 UI 요소는 이 팔레트를 엄격히 준수해야 합니다.

| 역할 | 이름 | HEX 코드 | 사용처 |
| :--- | :--- | :--- | :--- |
| **Primary** | Sage Green | `#6B8E23` | CTA 버튼, 성공 상태, '질서'의 시각화. 희망/해결책. |
| **Secondary** | Deep Charcoal Gray | `#36454F` | 헤더, 주요 텍스트, '혼돈'의 배경/구조. 안정감/신뢰. |
| **Neutral** | Light Beige | `#F5F5DC` | 배경색, 여백. 시각적 편안함 제공. |
| **Accent** | Warm Gray | `#BDBDBD` | 구분선, 보조 정보, 비활성화 상태. |
| **Warning** | Muted Coral | `#D2691E` | 주의 사항, '미결정' 상태. |

### 1.2. 타이포그래피 (Typography)
신뢰감을 주는 산세리프 폰트 사용을 원칙으로 합니다. (실제 개발 시, 웹 환경에 최적화된 폰트를 사용해야 함)

*   **메인 폰트:** Noto Sans KR (혹은 이에 준하는 명료한 산세리프)
*   **헤드라인 (H1/H2):** Deep Charcoal Gray (`#36454F`), Bold, 28pt ~ 36pt.
*   **본문 (Body):** Deep Charcoal Gray (`#36454F`), Regular, 16pt.
*   **보조 텍스트 (Caption):** Warm Gray (`#BDBDBD`), Regular, 12pt.

---

## 📐 2. 핵심 컴포넌트 UI/UX 가이드

### 2.1. 컴포넌트 A: 가격 비교 테이블 (Pricing Comparison Table)
*   **UX 목표:** 사용자가 자신의 상황에 맞는 최적의 패키지(Basic)를 빠르고 명확하게 인지하도록 돕는다.
*   **시각화 원칙:** '결정 피로 해소'를 위해 Basic 패키지를 명확하게 강조.

#### [디자인 스펙]
1.  **구조:** 3열 구조 (Basic / Standard / Premium).
2.  **배경:** 모든 패키지는 Light Beige (`#F5F5DC`) 배경.
3.  **강조 (Basic):** 10만원 Basic 패키지 열 전체에 **Sage Green (`#6B8E23`)**의 은은한 배경색을 적용하고, "가장 인기 있는 선택" 등의 레이블을 명확하게 표시합니다.
4.  **CTA 버튼:** 각 패키지 하단에 배치. Basic 패키지의 CTA 버튼은 Sage Green (`#6B8E23`)으로, 다른 패키지는 Deep Charcoal Gray (`#36454F`) 테두리만 사용합니다.
5.  **항목 명료성:** 각 기능 항목은 아이콘(Minimalist Line Icon)과 텍스트로만 구성하여 시각적 복잡성을 최소화합니다.

| 항목 | Basic (10만원) | Standard (30만원) | Premium (50만원) |
| :--- | :--- | :--- | :--- |
| **매칭 횟수** | 3회 | 10회 | 무제한 |
| **TCO 리포트** | **포함** (Sage Green 체크) | 포함 | 포함 |
| **우선 처리** | X | O | O |
| **CTA** | **[Basic 시작하기]** (Sage Green, Solid) | [Standard 시작하기] (Charcoal, Outline) | [Premium 시작하기] (Charcoal, Outline) |

### 2.2. 컴포넌트 B: TCO 리포트 시각화 (Total Cost of Ownership Report)
*   **UX 목표:** 사용자가 현재의 '혼돈' (불확실하고 예측 불가능한 상태)과 서비스 이용 후의 '질서' (예측 가능하고 통제된 상태)의 차이를 직관적으로 이해하게 한다.
*   **시각화 원칙:** 전환 전후 상태를 극적인 대비로 표현.

#### [디자인 스펙]
1.  **섹션 분리:** 리포트 화면은 반드시 'Before Chaos (혼돈 이전)' 섹션과 'After Order (질서 이후)' 섹션으로 분리합니다.
2.  **혼돈 (Before):**
    *   **색상:** 배경에 Muted Coral (`#D2691E`) 또는 Warm Gray (`#BDBDBD`) 계열의 불안정한 색상을 사용합니다.
    *   **시각화:** 복잡한 그래프나 텍스트 대신, **'물음표(❓)'** 아이콘과 **'불규칙적인 파동 선'**을 사용하여 불확실성을 표현합니다.
    *   **메시지:** "예측 불가능한 비용 지출과 시간 낭비."
3.  **질서 (After):**
    *   **색상:** 배경과 주요 요소에 **Sage Green (`#6B8E23`)**을 사용합니다.
    *   **시각화:** **'화살표(→)'** 아이콘과 **'안정적인 수평선'**을 사용하여 예측 가능성과 안정성을 표현합니다.
    *   **메시지:** "예측 가능한 통제된 비용과 시간."
4.  **전환 강조:** 두 섹션 사이에 크고 명확한 **Sage Green** 화살표를 배치하여 "→ (SH 서비스를 통한 전환)"을 시각적으로 전달합니다.

---
**[개발팀 전달 요약]**
*   **톤앤매너:** 차분함, 신뢰감 (Sage Green/Deep Charcoal Gray)
*   **핵심 시각 요소:** 혼돈 (불안정/❓/Warm Gray) ➡️ 질서 (안정/→/Sage Green)
*   **필수 구현:** 가격 비교 테이블에서 Basic 패키지 명확한 강조 및 CTA 버튼 분리 구현.

</create_file>

📊 평가: 완료 — 10만원 Basic 패키지의 최종 고해상도 디자인 스펙 및 핵심 컴포넌트 UI/UX 가이드를 구체적인 코드와 원칙을 포함하여 완성했습니다.
📝 다음 단계: 개발팀 피드백 수신 및 UI/UX 테스트를 위한 와이어프레임/모형 제작 (High-Fidelity Mockup) 진행

---
*참고: 이 산출물은 sessions/2026-12-17T13-10/HighFidelity_MVP_DesignSpec_v1.md 에 저장되었습니다.*

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인터네리어 서비스 사업\sessions\2026-12-17T13-10\HighFidelity_MVP_DesignSpec_v1.md
