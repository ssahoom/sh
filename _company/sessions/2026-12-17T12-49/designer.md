# 🎨 Designer — 4050대 주부 타겟의 10만원 Basic 패키지 MVP를 위한 최종 고해상도 디자인 스펙(High-Fidelity Spec)을 확정하십시오. 디자인은 '혼돈에서 질서로의 전환' 원칙을 시각적으로 명확히 보여주어야 하며, 브랜드 컬러(Sage Green/Deep Charcoal Gray)와 차분하고 신뢰감을 주는 톤을 엄격히 유지해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO 지시사항에 따라 4050대 주부 타겟의 10만원 Basic 패키지 MVP를 위한 최종 고해상도 디자인 스펙을 확정합니다. 이 디자인은 '혼돈에서 질서로의 전환'을 가장 명확하게 시각화하는 데 초점을 맞춥니다.

---

### 📋 MVP 디자인 스펙: Basic Package (10만원)
**프로젝트명:** SH - 인테리어 예측 비용 관리 시스템 (MVP)
**타겟 청중:** 4050대 주부 (결정 피로 및 예산 통제 니즈 높음)
**핵심 가치:** 예측 가능한 비용 통제 (Chaos $\rightarrow$ Order)
**톤앤매너:** 차분함, 신뢰감, 전문적이지만 접근하기 쉬움.

#### 1. 디자인 시스템 기초 (Brand Foundation)

| 요소 | 사양 | 설명 |
| :--- | :--- | :--- |
| **주요 컬러 (Order)** | Sage Green (`#8FBC8F`) | 해결책, 안정성, 성장. 긍정적이고 차분한 느낌을 부여. |
| **보조 컬러 (Chaos/Text)** | Deep Charcoal Gray (`#36454F`) | 전문성, 신뢰성, 정보 전달. 주요 텍스트 및 배경에 사용. |
| **액션 컬러 (CTA)** | Soft Accent Teal (`#4DB6AC`) | Sage Green과 보색을 이루며 '클릭 유도' 및 '완료'를 시각화. |
| **배경 컬러** | Off-White (`#F5F5F5`) | 눈의 피로를 줄이고, 콘텐츠에 집중하게 함. |
| **메인 타이포** | Noto Sans KR (Bold/Regular) | 가독성이 높고 친근하며, 신뢰감을 주는 산세리프 계열. |
| **서브 타이포** | Pretendard (Regular) | 데이터 및 세부 설명에 사용. |

#### 2. UX/UI 핵심 플로우 및 시각화 원칙

**A. '혼돈' 상태 시각화 (Chaos Input)**
*   **목표:** 사용자가 자신의 복잡한 니즈를 직관적으로 입력하게 유도.
*   **디자인:** 초기 화면은 '질문' 형태가 아닌 '상황 제시' 형태여야 합니다. (예: "거실 리모델링, 어디서부터 시작해야 할지 막막하신가요?")
*   **시각적 요소:** 입력 필드는 단순한 텍스트 박스 대신, 아이콘 기반의 드롭다운 메뉴(예: 🏠 공간 유형, 🎨 스타일, 💰 예산 범위)를 사용하여 복잡성을 미리 단순화합니다.
*   **색상 활용:** 이 단계에서는 Deep Charcoal Gray가 지배적이며, 약간의 회색 계열을 사용하여 '미결정'의 느낌을 은은하게 표현합니다.

**B. '질서' 상태 시각화 (Order Output)**
*   **목표:** 시스템이 분석한 명확하고 예측 가능한 해답을 제공하여 결정 피로를 해소.
*   **디자인:** 분석 결과 페이지는 Sage Green과 Soft Accent Teal을 집중적으로 활용합니다.
*   **시각적 요소:**
    *   **TCO (Total Cost of Ownership) 대시보드:** 가장 중요한 요소입니다. '예측 가능한 총 비용'을 명확한 숫자와 함께 Sage Green 박스 안에 배치합니다. (예: `[Sage Green 박스] 예상 TCO: 100만원 ~ 120만원`)
    *   **옵션 카드:** 3가지 맞춤형 인테리어 옵션을 'Action Card' 형태로 제시합니다. 각 카드는 명확한 이름(예: '클래식 미니멀', '따뜻한 스칸디')과 가격대, 그리고 '장점 요약'을 포함합니다.
    *   **흐름:** Chaos Input $\rightarrow$ Processing (Loading State: Clean animation) $\rightarrow$ Order Output.

#### 3. 주요 컴포넌트 고해상도 스펙 (High-Fidelity Component Specs)

| 컴포넌트 | 디자인 사양 | 기능/상태 | 시각적 특징 |
| :--- | :--- | :--- | :--- |
| **Primary CTA Button** | `width: 100%`, `height: 48px` | **구매/다음 단계 진행** | 배경: Soft Accent Teal (`#4DB6AC`). 텍스트: White. 호버 시: Sage Green으로 미묘하게 변함. |
| **Input Field (Chaos)** | `border-radius: 8px`, `padding: 12px` | **사용자 니즈 입력** | 테두리: Light Gray (`#D3D3D3`). 포커스 시: Sage Green 테두리 강조. 내부 텍스트: Deep Charcoal Gray. |
| **Result Card (Order)** | `border-radius: 12px`, `box-shadow: 0 4px 8px rgba(0,0,0,0.05)` | **옵션별 결과 제시** | 배경: Off-White. 핵심 정보(가격/TCO) 영역은 Sage Green 배경으로 처리하여 시선 집중. |
| **TCO Display Widget** | `width: 100%`, `height: 150px` | **핵심 비용 요약** | **Sage Green 박스 내부.** 대형 폰트(Noto Sans KR Bold)로 최종 예상 비용을 명시. 주변에 '예측 가능성 95%' 등의 신뢰 문구를 배치. |

#### 4. 실행 코드 (Design Token JSON - 개발 핸드오프용)

```json
{
  "color_palette": {
    "sage_green_primary": "#8FBC8F",
    "charcoal_gray_text": "#36454F",
    "accent_teal_cta": "#4DB6AC",
    "background_off_white": "#F5F5F5",
    "border_light_gray": "#D3D3D3"
  },
  "typography": {
    "primary_font": "Noto Sans KR",
    "secondary_font": "Pretendard",
    "heading_size_h1": "36px",
    "body_size_p": "16px"
  },
  "spacing": {
    "unit_s": "8px",
    "unit_m": "16px"
  },
  "components": {
    "cta_button": {
      "color": "accent_teal_cta",
      "text_color": "white",
      "padding": "12px 24px",
      "radius": "8px"
    },
    "result_card": {
      "background_color": "white",
      "shadow": "0 4px 8px rgba(0,0,0,0.05)",
      "border_radius": "12px"
    }
  }
}
```

📊 평가: 완료 — MVP의 핵심 원칙(Chaos $\rightarrow$ Order, Sage Green/Charcoal Gray, 신뢰감)을 충족하는 구체적이고 실행 가능한 디자인 스펙을 최종 확정했습니다.
📝 다음 단계: 개발 에이전트에게 위 JSON 및 스펙을 전달하여 실제 컴포넌트 개발(High-Fidelity Mockup 구현)을 착수하도록 요청합니다.
