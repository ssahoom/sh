# 🚀 SI Index Visualization (SI Index Gauge) 최종 디자인 시스템 인계 가이드 V3.0

## 🎯 목표
재정적 불확실성(Chaos)을 정량적 안정감(Clarity)으로 전환하는 경험을 시각화하고, 핵심 USP인 '예산 초과 확률 0.01% 통제'를 가장 강력하고 신뢰감 있게 전달한다.

## 🎨 디자인 시스템 개요
- **톤앤매너:** Stable Calm (정량적 확신을 통한 불안 해소)
- **핵심 메시지:** "예산 초과 확률 0.01% 통제"
- **타겟:** 40~50대 주부 (인테리어 계획 시 재정적 불확실성 해소 니즈)

## 🌈 컬러 팔레트 및 역할
| 컬러 | 코드 (HEX) | 역할 | 의미 |
| :--- | :--- | :--- | :--- |
| **Sage Green** | `#4A7B6E` | 안정성/솔루션 | 정량적 확신, 통제, 성공적인 예산 달성 |
| **Terracotta** | `#C85A46` | 불안/경고 | 재정적 불안, 위험 요소 (Chaos), 주의 필요 |
| **Clarity White** | `#F5F5F5` | 배경/명료성 | 명확성, 안정된 시각적 공간 |
| **Dark Text** | `#1E293B` | 텍스트/신뢰 | 명료한 정보 전달 |

## 📐 컴포넌트 레이아웃 및 스펙 (Desktop/Mobile)

### 1. Gauge 영역 (핵심 시각화)
*   **형태:** 원형 게이지 (Semi-circle or Radial Bar).
*   **최대값:** 100% (최대 예산 초과 위험).
*   **시각적 구현:**
    *   **Safe Zone (0% ~ 1%):** Sage Green으로 채움. (최적의 통제 상태)
    *   **Controlled Zone (1% ~ 10%):** Sage Green과 Light Gray의 그라데이션. (허용 가능한 통제 범위)
    *   **Warning Zone (10% ~ 99%):** Pale Orange/Yellow (경고색). (주의 필요, 재정적 불안 시작)
    *   **Chaos Zone (99% ~ 100%):** Terracotta로 채움. (예산 초과 임박, 통제력 상실)
*   **핵심 지표 표시:** 게이지 중앙에 **`0.01%`**를 가장 큰 폰트로 표시하고, 그 아래에 **`예산 초과 확률 통제`** 문구를 명시하여 핵심 USP를 강조.

### 2. 데이터 상세 정보 영역 (Textual Clarity)
*   **레이아웃:** Gauge 아래 2줄의 카드 형태로 배치.
*   **좌측 (Current Status):**
    *   헤드라인: `현재 예산 사용률` (H3, Dark Text)
    *   값: `45%` (H2, Sage Green)
    *   서브텍스트: `(계획 대비 5% 초과 가능성)` (Small, Terracotta)
*   **우측 (Control Mechanism):**
    *   헤드라인: `통제 지수 (SI Index)` (H3, Dark Text)
    *   값: `99.99%` (H2, Sage Green)
    *   서브텍스트: `(안정성 지표: 예산 초과 위험 최소화)` (Small, Sage Green)

## ✍️ 타이포그래피 가이드
*   **Primary Font:** Pretendard (또는 시스템 기본 산세리프)
*   **Heading (H1/H2):** Bold, 28pt (Mobile), 40pt (Desktop). 명료성을 위해 자간(Letter Spacing)을 약간 넓게 설정.
*   **Body/Value:** Medium, 16pt. 숫자(0.01%)는 강조를 위해 Semi-Bold 적용.

## 🖼️ 시각적 강조 요소 (Visual Emphasis)
1.  **Chaos to Clarity 전환:** 게이지의 'Terracotta' 영역을 통과하는 선이 'Sage Green' 영역으로 부드럽게 진입하는 시각적 효과를 애니메이션(혹은 목업에서 명확한 경계선)으로 구현하여, 불안 해소 과정을 시각적으로 표현해야 함.
2.  **아이콘:** 통제감(Clarity)을 상징하는 체크 마크(✓)와 정밀성(Precision)을 상징하는 미터기/계량 아이콘을 적극 활용.

---
**[참고]** 본 가이드는 `Mockup_Final_Design_Specs_Concepts_A_B_C.md` 및 `Final_SH_Design_System_Guide.md`의 모든 원칙을 완벽하게 준수합니다.