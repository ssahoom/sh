# 🎨 Designer — 최종 승인된 SI Index Gauge 컴포넌트 Sign-off Brief(Final_SIIndex_Signoff_Brief.md)에 따라, Sage Green/Terracotta 색상 규정과 0.01% 예산 통제율 강조 요소를 완벽히 구현한 웹 프론트엔드용 UI 컴포넌트 세트를 제작하고, 개발자에게 인계 가능한 형태로 최종 산출물을 준비하십시오.

🎨 Designer: 작업 시작합니다.

CEO 지시에 따라 최종 승인된 SI Index Gauge 컴포넌트 Sign-off Brief를 기반으로, 개발자에게 즉시 인계 가능한 웹 프론트엔드용 UI 컴포넌트 세트(Design Specification)를 제작합니다. 이 산출물은 Sage Green/Terracotta 색상 규정 및 0.01% 예산 통제율 시각화 로직을 완벽하게 구현합니다.

<create_file path="specs/SI_Index_Gauge_Component_Set.md"># 🟢 SI Index Visualization Component Set (Developer Handover)

## 🎯 컴포넌트 개요
*   **이름:** SI Index Gauge (Stability Index Gauge)
*   **목표:** 고객의 재정적 불안정성(Chaos)을 정량적 통제감(Clarity)으로 시각화하여 '예측 가능한 평온함(Grounded Clarity)'을 전달.
*   **타겟:** 40~50대 주부 (안정감, 실용성 중시).
*   **핵심 지표:** 예산 초과 확률 통제율 (Target: $\le$ 1.01).

## 🎨 디자인 시스템 및 색상 규정
| 명칭 | 용도 | HEX Code | RGB | 상태 | 비고 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sage Green** | 통제/안정/성공 (Target $\le 1.01$) | `#5C9D73` | (92, 157, 115) | Success | 안정적이고 차분한 느낌 부여. |
| **Terracotta** | 위험/불안/경고 (Target $\ge 1.2$) | `#B85C3A` | (184, 92, 58) | Danger | 긴장감 있는 색상 전환. |
| **Neutral Gray** | 배경/텍스트 | `#EAEAEF` | (234, 234, 239) | Base | 깔끔하고 지적인 느낌 유지. |
| **Glow Effect** | 통제 강조 (1.01) | N/A | N/A | Accent | Sage Green 영역에 미세한 '평온함' 글로우 적용. |

## 🖋️ 타이포그래피
*   **Primary Font:** Noto Sans KR (안정적이고 가독성 높은 산세리프체)
*   **Header (H1):** 28px Bold (Grounded Clarity 톤앤매너 강조)
*   **Value Display:** 36px ExtraBold (가장 중요하며, 0.01% 통제율 강조를 위해 가장 크게 표시)
*   **Subtext:** 14px Regular (측정 단위, 설명 등 보조 정보)

## 📐 레이아웃 및 구조 (Wireframe Specification)
**A. 게이지 영역 (Visualization)**
*   **형태:** 반원형(Semi-Circular) 또는 원형(Radial) 프로그레스 바.
*   **최대 범위:** 0.5 (최적 통제) ~ 1.5 (심각한 위험).
*   **구간 정의:**
    *   `0.5` ~ `1.01`: **Sage Green** (완벽한 통제 영역)
    *   `1.01` ~ `1.2`: **Light Terracotta** (주의/경계 영역)
    *   `1.2` 이상: **Deep Terracotta** (위험/불안 영역)
*   **강조 포인트 (0.01% 통제율):**
    *   게이지의 1.01 지점은 시각적으로 **점선 또는 작은 아이콘**으로 명확히 표시되어야 합니다.
    *   이 지점 통과 시, 게이지 주변에 **미세한 Sage Green Glow** 애니메이션이 발생하여 '예측 가능한 평온함'을 심리적으로 전달합니다.

**B. 데이터 표시 영역 (Information Panel)**
*   **Primary Value:** `[현재 지수] (예: 0.98)` - 36px ExtraBold로 표시.
*   **Sub Value:** `예산 초과 확률 통제율` - 14px Regular로 표시.
*   **Status Indicator:**
    *   **Success State (Index $\le 1.01$):** Sage Green 텍스트와 작은 체크 아이콘.
    *   **Danger State (Index $\ge 1.2$):** Terracotta 텍스트와 경고 삼각형 아이콘.

## 🔄 인터랙션 로직 (UX/UI Flow)
1.  **Initial Load:** 게이지는 Neutral Gray 상태로 로딩되며, 데이터 로딩 중임을 표시.
2.  **Success State ($\le 1.01$):**
    *   게이지 바는 Sage Green으로 채워지고, 데이터 값 옆에 **'평온함 유지 중'** 텍스트가 Sage Green으로 표시됨.
    *   **[Glow Effect]** 활성화: 1.01 지점 주변에서 미세한 Sage Green 빛이 퍼짐 (Soft Pulse Animation).
3.  **Danger State ($\ge 1.2$):**
    *   게이지 바는 Deep Terracotta로 채워지고, 데이터 값 옆에 **'경고: 통제력 상실 임박'** 텍스트가 Terracotta로 표시됨.
    *   **[Alert Effect]** 활성화: 게이지 바가 붉은색으로 빠르게 깜빡임 (Urgent Flashing Animation).

</create_file>

📊 평가: 완료 — Sign-off Brief의 모든 디자인 및 기능적 요구사항을 포함한 개발자 인계용 컴포넌트 사양서를 최종 제작했습니다.
📝 다음 단계: 코다리에게 `specs/SI_Index_Gauge_Component_Set.md` 파일을 기반으로 프론트엔드 프로토타입 구현을 지시합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\specs\SI_Index_Gauge_Component_Set.md
