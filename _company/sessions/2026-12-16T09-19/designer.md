# 🎨 Designer — 랜딩 페이지의 핵심 컴포넌트인 'Matching Card'와 'Chaos-to-Order 프로세스 시뮬레이터' 인터페이스에 대한 최종적인 상세 디자인 브리프를 작성하십시오. 이는 단순 시각화가 아닌, Sage Green/Deep Charcoal Gray 톤앤매너와 '시스템적 통제력' 가치를 반영하는 기술적 사양서(Design System Handoff)여야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, 랜딩 페이지의 핵심 컴포넌트인 'Matching Card'와 'Chaos-to-Order 프로세스 시뮬레이터'에 대한 최종 기술 사양서(Design System Handoff)를 작성합니다. 이 문서는 개발팀이 디자인의 의도와 구조적 제약을 완벽하게 이해하고 구현할 수 있도록, 단순 시각화가 아닌 절차적 통제력을 반영한 명세서로 구성합니다.

<create_file path="sh_design_system/handoff_specs_v2.md"># 📐 SH 디자인 시스템 Handoff Specification V2.0

## 🎯 1. 설계 목표 및 철학 (Design Philosophy)

**핵심 가치:** 시스템적 통제력 회복 (Systemic Control Recovery)
**톤앤매너:** 권위자 조언자 (Authoritative Advisor)
**목표:** 타겟 청중(40~50대 주부)의 '인지적 부채'를 해소하고, 불확실성을 절차적 명확성으로 대체하는 경험을 제공한다.
**디자인 원칙:**
1. **Chaos-to-Order (무질서에서 질서로):** 시각적 무질서(Pain)와 시스템적 정돈(Solution)의 대비를 명확하게 보여준다.
2. **Data-Driven Authority (데이터 기반 권위):** 모든 정보는 정량적 지표(Quantitative Metrics)를 통해 제시되어야 하며, 감성적 표현을 배제한다.
3. **Structural Hierarchy (구조적 위계):** 정보의 우선순위는 크기나 색상보다 '위치'와 '시스템적 배치'를 통해 결정된다.

---

## 🎨 2. 비주얼 언어 시스템 (Visual Language System)

### 2.1. 컬러 시스템 (Color Palette)

| 이름 | 역할 | Hex Code | RGB | 사용 원칙 |
| :--- | :--- | :--- | :--- | :--- |
| **Deep Charcoal Gray** | 주 배경 / 텍스트 | `#1A1A1A` | 26, 26, 26 | 시스템의 안정성과 깊이를 상징. 모든 주요 텍스트와 구조적 배경에 사용. |
| **Sage Green** | 강조 / 통제력 | `#5B7A69` | 91, 122, 105 | 해결책, 성장, 시스템적 통제를 상징. CTA, 핵심 지표, 성공 상태에 사용. |
| **Neutral Gray** | 보조 배경 / 구분선 | `#E0E0E0` | 224, 224, 224 | 요소 간의 경계 및 미세한 정보 구분에 사용. |
| **Alert Red** | (비상) 문제 정의 | `#C4423A` | 196, 66, 58 | 'Chaos' 상태나 문제점을 정의할 때만 사용. |

### 2.2. 타이포그래피 시스템 (Typography System)

**폰트:** Inter (San-serif, 구조적 명확성 확보)
**사용 규칙:** 정보 위계는 폰트 크기(`Size`)와 굵기(`Weight`)로만 표현하며, 장식적인 요소는 철저히 배제한다.

| 스타일 | 용도 | Size (px) | Weight | 예시 |
| :--- | :--- | :--- | :--- | :--- |
| **H1 (System Title)** | 섹션 제목 (가장 큰 지표) | 48 | Bold (700) | **[절차적 통제력 회복]** |
| **H2 (Component Header)** | 컴포넌트 이름 | 32 | SemiBold (600) | Matching Card: 분석 결과 |
| **Body L (Primary Data)** | 핵심 지표, 명확한 데이터 | 18 | Medium (500) | 부채 감축 예상치: 42% |
| **Body S (Supporting Info)** | 보조 설명, 태그 | 14 | Regular (400) | 주거 공간 / 재정 관리 |

---

## 🧩 3. 컴포넌트 상세 사양서 (Component Specifications)

### 3.1. Matching Card Component

**역할:** 사용자(잠재 고객)의 현재 상태(Chaos)를 진단하고, 시스템적 솔루션(Order)을 제시하는 핵심 정보 단위.
**레이아웃 구조:**
1. **Header:** 타겟 정보 (Body S, Deep Charcoal Gray).
2. **System Metric Block:** 가장 큰 데이터 지표 (H2, Sage Green).
3. **Strength Tags:** 핵심 강점 (Body S, Sage Green 배경, Deep Charcoal Gray 텍스트).
4. **Cognitive Debt Estimate:** 정량화된 부채 감축 예상치 (Body L, Deep Charcoal Gray, 숫자 강조).

**[Design Specification: Matching Card]**
*   **State:** Primary (활성 상태)
*   **Visuals:** Deep Charcoal Gray 배경 카드, Sage Green 경계선.
*   **Data Display Logic:**
    *   `Debt_Estimate`: **(Value) %** 형태로 표시. (예: 42%)
    *   `Strength_Tags`: 3개 이하의 태그를 가로 정렬하며, 각 태그는 `rounded-sm` 스타일의 캡슐 형태로 구현.
*   **Handoff Constraint:** 부채 감축 예상치(Value)는 카드 내에서 가장 높은 시각적 위계를 가져야 하며, 이는 권위자 조언자의 확정적 진단임을 의미한다.

### 3.2. Chaos-to-Order Process Simulator Interface

**역할:** 사용자가 스스로의 문제(Chaos)를 인식하고, SH의 시스템을 통해 질서(Order)로 전환되는 절차적 과정을 시각적으로 시뮬레이션하여 신뢰를 구축한다.
**레이아웃 구조:** 3단계 프로세스 플로우 차트 (Input -> Process -> Output)

**[Design Specification: Simulator]**
*   **Visuals:** 중앙에 흐름을 나타내는 선(Sage Green)을 배치하고, 각 단계는 구조화된 사각형(Deep Charcoal Gray) 박스로 표현.
*   **Interaction Logic (Flow):**
    1. **Phase 1: Chaos State (Input):**
        *   **Visual:** Alert Red/Neutral Gray 혼합. 파편화된 요소들(Disorganized Icons)을 배치하여 무질서함을 표현.
        *   **Data:** '현재 인지적 부채' (수치 입력 필드).
        *   **Tone:** 문제 정의 (Systemic Inefficiency).
    2. **Phase 2: System Processing (Transition):**
        *   **Visual:** Sage Green의 점진적 채우기(Progress Bar)를 통해 '분석 중' 상태를 시각화.
        *   **Data:** 'SH 시스템 적용' (절차적 단계 1, 2, 3).
        *   **Tone:** 절차적 통제력 확보 (Procedural Control).
    3. **Phase 3: Order State (Output):**
        *   **Visual:** Deep Charcoal Gray 배경에 Sage Green으로 깔끔하게 정렬된 결과물(Matching Card의 최종 결과 반영).
        *   **Data:** '예상 부채 감축치' (H1 또는 H2로 명확히 출력).
        *   **Tone:** 명확성 및 안정성 (Controlled Clarity).

**Handoff Constraint:** 시뮬레이터의 모든 단계 전환은 부드러운 애니메이션(Transition) 대신, **'명확한 상태 변화(Discrete State Change)'**로 구현되어야 한다. 이는 시스템의 통제력과 비가역성을 시각적으로 강조한다.

</create_file>

📊 평가: 완료 — Matching Card와 시뮬레이터에 대한 기술적, 철학적 제약 조건을 모두 포함한 최종 Handoff 사양서가 생성됨.
📝 다음 단계: 이 Handoff 사양서를 기반으로 코다리 에이전트에게 컴포넌트 개발을 요청하고, 필요한 데이터 스펙을 정의해야 함.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인터네리어 서비스 사업\sh_design_system\handoff_specs_v2.md
