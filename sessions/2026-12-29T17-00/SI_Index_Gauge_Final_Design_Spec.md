# 🟢 SI Index Gauge 최종 디자인 시스템 스펙 (V3.0)

## 🎯 목표: 정량적 통제감(Clarity) 시각화
*   **핵심 메시지:** 0.01% 예산 초과 통제 (Chaos $\to$ Clarity)
*   **타겟:** 40~50대 주부 (직관성, 낮은 인지 부하 최우선)
*   **철학:** Grounded Clarity (견고함과 명확성)

## 🎨 비주얼 정의
| 요소 | HEX Code | 역할 |
| :--- | :--- | :--- |
| Primary (Deep Navy) | `#1A233A` | 주 배경, 텍스트 (안정성) |
| Secondary (Warm Beige) | `#F0E4D0` | 강조, 배경 대비 (따뜻함) |
| Optimal Fill | `#4CAF50` | 99.9% 이상 (완벽 통제) |
| Warning Fill | `#FF9800` | 98% ~ 99.8% (경계 임박) |
| Critical Fill | `#D32F2F` | 98% 미만 (불안정) |

**Typography:** Noto Sans KR (가독성 최우선).

## 📐 레이아웃 및 컴포넌트 구조
### 1. SI Index Gauge (게이지)
*   **형태:** 반원형 진행 게이지 (Arc Gauge).
*   **기준:** 0% (최대 불안정) $\to$ 100% (완벽 통제).
*   **앵커 포인트:** 게이지 내부에 **99.9% 경계선**을 Warm Beige 톤의 얇은 수직선으로 명확하게 삽입.
*   **표시:** 게이지 중앙에 현재 점수를 가장 크게 표시. (예: **99.7%**)

### 2. 상태 메시징 (UX)
게이지 하단에 상황에 맞는 짧고 확신을 주는 문구를 배치.

| Index Range | Color | Message (Korean) | Callout Style |
| :--- | :--- | :--- | :--- |
| **99.9% - 100%** | `#4CAF50` | 걱정 없이 완벽하게 통제된 예산입니다. | Deep Navy 텍스트, Warm Beige 밑줄 |
| **98% - 99.8%** | `#FF9800` | 매우 안정적입니다. 0.01% 초과를 경계하세요. | Warm Beige 텍스트, Amber 포인트 |
| **0% - 97.9%** | `#D32F2F` | 예산 통제가 필요합니다. 상세 내역을 확인하세요. | Deep Navy 텍스트, Red 강조 |

## 🎬 인터랙션 및 애니메이션
*   **Fill Animation:** 게이지 진행은 선형(Linear)으로 부드럽게(Ease-in-out) 진행되어야 하며, 상태 변화(색상)는 1초 이내에 부드럽게 Transition.
*   **Boundary Pulse:** 게이지가 99.9% 경계선에 근접하거나 도달 시, 해당 경계선 주변에 미세한 펄스 애니메이션(Warm Beige)을 적용하여 시각적 강조.
*   **Focus State:** 클릭 시, Deep Navy 배경 위 Warm Beige 테두리가 활성화되는 Focus Ring 효과 적용.