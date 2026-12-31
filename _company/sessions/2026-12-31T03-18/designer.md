# 🎨 Designer — 최종 기술 사양서(Technical Specification)를 기반으로 'SI Index Gauge' 컴포넌트의 고정밀 프로토타입(High-Fidelity Prototype)을 시각화하십시오. Chaos Red/Warm Beige 팔레트와 정량적 통제감을 극대화하는 UX/UI를 구현해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, 최종 기술 사양서(Technical Specification)를 기반으로 'SI Index Gauge' 컴포넌트의 고정밀 프로토타입 시각화 사양을 작성합니다. 이 사양은 개발팀(코다리)이 즉시 High-Fidelity Prototype을 구현할 수 있도록 모든 시각적, 상호작용적 요소를 정의합니다.

<create_file path="d:\AI 1인 기업 test\sessions\2026-12-31T03-00\SI_Index_Gauge_HighFidelity_Prototype_Spec.md">
# ⚙️ SI Index Gauge - High-Fidelity Prototype Design Specification (V3.0)

**목표:** 고객의 재정적 불안(Chaos)을 SH 서비스가 제공하는 정량적 통제감(Clarity)으로 전환하는 경험을 시각적으로 극대화한다.
**타겟:** 40~50대 주부 (재정적 불확실성에 민감)
**톤앤매너:** Grounded Clarity (데이터 기반의 안정감과 명확한 통제)
**핵심 가치:** 0.01% 예산 초과 통제 (예측 가능한 재정적 통제감)

---

## 🎨 1. 디자인 시스템 & 팔레트 정의

### 1.1. 컬러 팔레트 (Color Palette)
| 상태 | 이름 | 색상 코드 | 사용 목적 | 시각적 의미 |
| :--- | :--- | :--- | :--- | :--- |
| **Clarity (안정)** | Warm Beige | `#F5E6C5` | SI Index > 99% (정상/통제됨) | 따뜻함, 안정감, 예측 가능성 |
| **Warning (위험)** | Soft Amber | `#FFC107` | SI Index 90% ~ 99% (경고/주의 필요) | 주의, 모니터링 필요 |
| **Chaos (위험)** | Chaos Red | `#C62828` | SI Index < 90% (예산 초과 위험) | 불안, 통제 상실, 즉각적 조치 필요 |
| **Base** | Dark Slate | `#37474F` | 텍스트, 배경(UI 요소) | 신뢰성, 명확성 |

### 1.2. 타이포그래피 (Typography)
*   **Primary Font:** Noto Sans KR (고딕 계열)
*   **Clarity State:** Weight 600 (Bold), Size 28pt (정량적 데이터 강조)
*   **Chaos State:** Weight 700 (Extra Bold), Size 28pt (경고 강조)

---

## 🧭 2. 컴포넌트 구조 및 레이아웃 (Layout & Structure)

### 2.1. 메인 컴포넌트: SI Index Gauge
*   **형태:** 원형 게이지 (Circular Gauge) 또는 반원형 슬라이더 (Semi-Circular Slider) 형태.
*   **시각적 표현:** 게이지 바(Bar)가 SI Index 값에 따라 움직이며 색상이 실시간으로 변화한다.
*   **레이아웃:**
    1.  **헤드라인 (Top):** "현재 재정 안정성 지수"
    2.  **게이지 (Center):** SI Index 수치 및 컬러 바.
    3.  **서브 텍스트 (Bottom):** 현재 상태 메시지 (예: "예산 통제 범위 내입니다." 또는 "위험 경고: 예산 초과 위험도가 높습니다.")

### 2.2. 상태별 시각화 (State Visualization)

| 상태 | SI Index 값 | 게이지 색상 | 게이지 애니메이션 | 상태 메시지 (Sub-Text) |
| :--- | :--- | :--- | :--- | :--- |
| **Clarity** | $99.9\% \sim 100\%$ | Warm Beige (`#F5E6C5`) | 부드러운 확정 애니메이션 (Smooth Lock) | "완벽한 통제감: 예산 내에서 안정적으로 운영 중." |
| **Warning** | $90\% \sim 99.9\%$ | Soft Amber (`#FFC107`) | 느린 경고 애니메이션 (Slow Pulse) | "주의 필요: 예산 초과 위험이 감지되었습니다. 변수 조정을 권장합니다." |
| **Chaos** | $0\% \sim 89.9\%$ | Chaos Red (`#C62828`) | 급격한 충격 애니메이션 (Sharp Jolt) | **"🚨 위험 상태: 예산 초과 임계치 돌파! 즉시 통제 조치 필요."** |

---

## 🎬 3. 인터랙션 및 애니메이션 스펙 (Interaction & Animation)

### 3.1. 데이터 변화 시 (Input Change)
*   **트리거:** 사용자가 입력 변수(예산, 변수)를 변경할 때.
*   **애니메이션:** 게이지 바가 현재 값에서 목표 값으로 이동할 때, 0.5초 동안 부드럽게 트래킹(Tracking)된다. (Linear Interpolation).
*   **피드백:** 값이 급격히 Chaos Red 영역으로 진입할 경우, 짧은 강렬한 진동(Vibration) 효과와 함께 경고음(Soft, Low-frequency tone)이 발생한다.

### 3.2. 상태 전환 시 (State Transition)
*   **Clarity $\to$ Chaos 전환:**
    *   게이지 색상이 Warm Beige $\to$ Chaos Red로 즉시 변환되며, 1.0초 동안 게이지 바가 떨리면서(Shaking effect) 위험을 강조한다.
    *   Sub-Text의 폰트 색상이 Dark Slate $\to$ Chaos Red로 변경된다.
*   **Chaos $\to$ Clarity 전환:**
    *   게이지 색상이 Chaos Red $\to$ Warm Beige로 전환된다. 이 과정은 2.0초에 걸쳐 점진적으로(Gradient Fade) 이루어지며, 통제 회복의 희망적인 느낌을 준다.

---

**[개발 참고]**
*   모든 숫자 데이터는 소수점 첫째 자리까지 표시하며, '예산 준수율'을 강조하는 텍스트가 반드시 병기되어야 한다.
*   (최종 기술 사양서 참조: `sessions/2026-12-31T03-03/designer.md`)

</create_file>

📊 평가: 완료 — 'SI Index Gauge' 컴포넌트의 시각적, 상호작용적 고정밀 프로토타입 사양을 최종 확정하여 개발 착수 준비를 완료했다.
📝 다음 단계: 코다리 에이전트에게 위 사양서(d:\AI 1인 기업 test\sessions\2026-12-31T03-00\SI_Index_Gauge_HighFidelity_Prototype_Spec.md)를 전달하고, 실제 인터랙티브 프로토타입 구현을 요청한다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\sessions\2026-12-31T03-00\SI_Index_Gauge_HighFidelity_Prototype_Spec.md
