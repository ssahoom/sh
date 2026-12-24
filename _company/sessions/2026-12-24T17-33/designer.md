# 🎨 Designer — 최종 확정된 'Sage Green 톤'과 'Chaos $	o$ Clarity' 내러티브를 반영하여, SI Index Gauge 컴포넌트의 최종 UI/UX 목업(Mockup)을 확정하십시오. 이 목업은 '0.01% 예측 가능한 비용 통제'라는 USP를 시각적으로 가장 강력하고 신뢰감 있게 전달할 수 있어야 하며, 이를 유튜브 썸네일 및 랜딩 페이지에 즉시 적용 가능하도록 상세 가이드를 포함해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO 지시에 따라, 최종 확정된 디자인 시스템과 내러티브를 통합하여 SI Index Gauge 컴포넌트의 최종 UI/UX 목업 및 디자인 가이드라인을 확정합니다. 이 가이드는 랜딩 페이지와 유튜브 썸네일 등 모든 접점에서 '0.01% 예측 가능한 비용 통제'라는 USP를 시각적, 감성적으로 강력하게 전달하도록 설계되었습니다.

다음은 확정된 최종 디자인 시스템 가이드 파일입니다.

<create_file path="~/Final_SH_SI_Index_Gauge_Design_System_Guide.md">
# 🚀 SI Index Gauge 최종 디자인 시스템 가이드 (V3.0 - Final Mockup)

## 🎯 디자인 목표
재정적 불안정(Chaos)을 SH 서비스가 제공하는 정량적 통제감(Clarity)으로 전환하는 시각적 경험을 제공한다. 모든 디자인 요소는 '0.01% 예측 가능한 비용 통제'라는 핵심 가치를 신뢰감 있고 고급스럽게 전달해야 한다.

## 🌿 핵심 디자인 요소
*   **컬러 팔레트:**
    *   **Chaos State (불안):** `#B33F3F` (Terracotta - 위험/불확실성)
    *   **Transition State (과정):** `#D99A5C` (Amber - 경고/변화)
    *   **Clarity State (안정):** `#528F66` (Sage Green - 안정/통제)
    *   **Neutral/Text:** `#333333` (Dark Grey)
*   **타이포그래피:**
    *   **Primary Font:** Pretendard (산세리프, 가독성 최우선)
    *   **USP Highlight Font:** Noto Sans KR (고급스러움 강조, 숫자 굵게 처리)
*   **레이아웃 원칙:**
    *   정보 밀도는 낮추고, 핵심 지표(Index Score)에 시선이 집중되도록 여백(Whitespace)을 최대화한다.

## 📐 SI Index Gauge 컴포넌트 스펙

### 1. 컴포넌트 구조
*   **Type:** Dynamic Circular Gauge (동적 원형 게이지)
*   **Size:** Desktop (700px W x 350px H), Mobile (320px W x 160px H)
*   **Key Elements:**
    1.  **Index Score Display:** 현재 통제율을 나타내는 숫자 (예: **99.99%**).
    2.  **Status Text:** 현재 상태 설명 (예: '예측 가능', '불안정', '위험').
    3.  **Visual Arc:** 색상 변화를 통해 Chaos $\to$ Clarity를 표현하는 동적 아크.

### 2. 상태별 디자인 및 인터랙션 가이드

| 상태 | 통제율 (Index) | 시각적 표현 (색상) | Status Text | 인터랙션 (UX) |
| :--- | :--- | :--- | :--- | :--- |
| **Chaos (불안)** | 0% ~ 50% 미만 | `#B33F3F` (Terracotta) | "통제 불능 상태" | 게이지 아크가 불규칙하게 깜빡임. Score Display가 불안정하게 미세하게 흔들리는 애니메이션 적용. |
| **Transition (변화)** | 50% ~ 90% | `#D99A5C` (Amber) | "안정화 과정 중" | 아크가 천천히 회전하며 Sage Green을 향해 이동. Score Display가 점진적으로 안정화되는 모션 적용. |
| **Clarity (안정)** | 90% 이상 | `#528F66` (Sage Green) | **"0.01% 예측 가능"** | 게이지 아크가 완벽한 원을 이루며 고정됨. Score Display가 굵고 선명하게 고정되며, 작은 '체크 마크' 애니메이션이 주기적으로 발생. |

### 3. 활용 가이드라인

#### A. 랜딩 페이지 Hero Section 적용 (High Fidelity Mockup)
*   **목적:** 사용자의 불안을 해소하고 SH의 정량적 통제력을 즉각적으로 입증.
*   **위치:** Hero Section 중앙, CTA 바로 위.
*   **UX Flow:** 방문자가 간단한 데이터 입력 (예: 월 지출 항목) $\to$ SI Index Gauge가 **Chaos State**로 시작 $\to$ SH 서비스 로직 적용 (잠시 로딩 애니메이션) $\to$ 게이지가 **Clarity State**로 극적으로 전환되는 시퀀스를 시각적으로 구현.
*   **Copy Placement:** 게이지 바로 아래에 "예산 초과 확률 **0.01%**를 통제하세요." 문구를 Noto Sans KR 굵게 처리하여 배치.

#### B. 유튜브 썸네일 적용 (Thumbnails Concept)
*   **목적:** 클릭 유도 (CTR) 극대화. 불안(Chaos)과 해답(Clarity)의 대비를 통해 감정적 자극 제공.
*   **Layout:** 3분할 레이아웃 권장.
    1.  **Left Panel (Chaos):** 어두운 배경, `#B33F3F` 색상의 불안한 그래프 이미지 (파편화된 이미지).
    2.  **Center (The Question):** 크고 충격적인 텍스트 ("매달 돈이 사라진다?", "재정적 불안?").
    3.  **Right Panel (Clarity):** 밝고 차분한 배경, **Sage Green**으로 빛나는 SI Index Gauge Mockup (최대 통제율 99.99% 표시).
*   **Text Overlay:** "0.01% 통제" 문구를 가장 크게, 대비되는 흰색으로 배치.

---
*최종 승인된 SI Index Gauge 목업 및 디자인 시스템 인계 가이드 (V3.0)입니다.*
</create_file>

📊 평가: 완료 — SI Index Gauge의 최종 UI/UX 목업과 랜딩 페이지 및 썸네일 적용을 위한 상세 가이드를 하나의 통합된 문서로 완성했습니다.
📝 다음 단계: 확정된 SI Index Gauge 디자인 시스템을 기반으로, 타겟층(40~50대 주부)의 감성을 자극할 유튜브 썸네일 시안 3가지(A/B/C)를 구체적인 이미지 레퍼런스와 함께 제시해야 합니다.

---
## 📁 파일 액션 결과

✅ 생성: ~\Final_SH_SI_Index_Gauge_Design_System_Guide.md
