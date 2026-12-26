# 📊 SI Index Gauge 데이터-디자인 계약서 (V1.0)
**작성 목적:** 백엔드 로직의 상태(SI Index)와 프론트엔드 시각화(Gauge 컴포넌트) 간의 완벽한 데이터 흐름 및 UX/UI 연동을 보장.
**핵심 메시지:** 예측 가능한 재정적 통제감 (0.01% 예산 초과 통제)

## 1. 논리적 상태 정의 (Backend Logic - si_logic.py 기반)
| 로직 상태 (SI Index) | 데이터 계약 (Input) | 정의 (Condition) | 핵심 메시지 |
| :--- | :--- | :--- | :--- |
| **Clarity** | `budget_variance` | $\text{variance} \le 0.0001$ | 완벽한 통제감. 재정적 안정. |
| **Transition** | `budget_variance` | $0.0001 < \text{variance} < 0.005$ | 주의 필요. 통제 노력 중. |
| **Chaos** | `budget_variance` | $\text{variance} \ge 0.005$ | 통제 상실. 재정적 불안. |

## 2. 시각적 상태 매핑 (Frontend/UX Mapping)
위의 논리적 상태가 UI에 반영될 때의 구체적인 디자인 스펙입니다.

### 2.1. Clarity State (완벽한 통제감)
*   **Visual Theme:** Sage Green (안정성, 평온함)
*   **Gauge Visualization:** 목표치($0.0001$)를 초과하여 완전히 채워진 상태. 안정적이고 부드러운 '지속(Sustain)' 애니메이션.
*   **Color Palette:** Primary: #6A994E (Sage Green), Accent: #F0F4EC (Light Background)
*   **UX Feedback:** 긍정적인 미니 애니메이션 (예: 작은 체크 마크, 미세한 파동).
*   **Key Copy:** "예산 통제율 99.99% 달성. 완벽하게 예측 가능합니다."

### 2.2. Transition State (주의 필요)
*   **Visual Theme:** Amber/Yellow (경고, 경계)
*   **Gauge Visualization:** 목표치($0.0001$)를 벗어나 경고 구역으로 진입. '진행(Progress)' 애니메이션.
*   **Color Palette:** Primary: #E0A800 (Amber), Accent: #F0F4EC
*   **UX Feedback:** 미묘한 진동(Subtle Vibration)과 경고 아이콘 활성화.
*   **Key Copy:** "경계 영역 진입. 0.01% 통제 범위에 근접했습니다. 재검토가 필요합니다."

### 2.3. Chaos State (통제 상실)
*   **Visual Theme:** Terracotta Red (위협, 불안)
*   **Gauge Visualization:** 경계치($0.005$)를 넘어 급격히 치솟는 상태. 강렬한 '급상승(Surge)' 애니메이션.
*   **Color Palette:** Primary: #B8362D (Terracotta Red), Accent: #F0F4EC
*   **UX Feedback:** 불규칙적인 파동 및 시각적 노이즈(Visual Noise) 효과.
*   **Key Copy:** "예산 통제 상실. 통제력을 잃었습니다. 지금 바로 재설정하세요."

## 3. 개발자 핸드오프 요약
*   **[코다리]** `si_logic.py`에서 반환되는 `status` (Chaos, Transition, Clarity)와 `index_value`를 이 계약서의 **[1. 논리적 상태 정의]** 테이블과 정확히 일치시켜야 합니다.
*   **[Designer]** 이 계약서의 **[2. 시각적 상태 매핑]**을 기반으로 CSS/컴포넌트 스펙을 최종 확정하고, 각 상태에 맞는 애니메이션 타이밍(예: Chaos 진입 시 500ms 내 급격한 전환)을 명시해야 합니다.