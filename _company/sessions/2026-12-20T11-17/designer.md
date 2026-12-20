# 🎨 Designer — SH 디자인 시스템 가이드라인과 Mockup QA 보고서를 기반으로, '견적 대비 최종 지출 비율 1.01 이하'를 시각적으로 명확하게 전달할 수 있는 SI Index Gauge 컴포넌트의 최종 디자인 스펙을 확정하고, Codary가 개발할 수 있도록 모든 규정 준수 항목(Sage Green Glow, Pretendard, Chaos->Clarity 내러티브)을 포함한 최종 디자인 브리프를 작성하십시오.

🎨 Designer: 작업 시작합니다.

CEO 지시에 따라, 핵심 가치인 '견적 대비 최종 지출 비율 1.01 이하'를 시각적으로 증명하는 SI Index Gauge 컴포넌트의 최종 디자인 스펙을 확정합니다. 이 브리프는 디자인 시스템의 모든 규정(Sage Green Glow, Pretendard, Chaos $\rightarrow$ Clarity 내러티브)을 100% 준수하며, Codary가 프로토타입 개발에 바로 사용할 수 있도록 구체적인 스펙을 포함합니다.

<create_file path="SI_Index_Gauge_Final_Design_Brief.md"># 🟢 SI Index Gauge 최종 디자인 브리프 (SH)

## 1. 프로젝트 개요 및 목표
**컴포넌트명:** SI Index Visualization (안정성 지수 시각화)
**목표:** 고객의 재정적 불확실성(Chaos)을 SH 서비스가 제공하는 정량적 통제감(Clarity)으로 전환시키는 과정을 단일 컴포넌트로 시각화한다.
**핵심 전달 메시지:** "견적 대비 최종 지출 비율 1.01 이하 달성" (99% 예측 가능 비용).
**타겟 청중:** 40~50대 주부 (재정적 안정성을 최우선으로 생각함).

## 2. 디자인 시스템 및 규정 준수 (Mandatory Compliance)
| 규정 항목 | 상세 내용 | 적용 근거 |
| :--- | :--- | :--- |
| **Narrative Flow** | Chaos (불안정) $\rightarrow$ Clarity (통제감) | 모든 시각적 변화의 근간 |
| **Clarity Color** | Sage Green (정량적 안정성) | 확정된 디자인 색상 (Green Glow) |
| **Chaos Color** | Deep Red/Orange (재정적 위험/불안) | 불안정성 시각화 (Danger Zone) |
| **Typography** | Pretendard (모든 텍스트) | 확정된 폰트 시스템 |
| **Layout** | 12-Column Grid System | Clarity 상태 시 안정감 확보 |
| **KPI 강조** | 지수 값(Index Value)은 반드시 정량적 수치로 전환 | 핵심 메시지 증명 방식 |

## 3. 컴포넌트 상세 스펙 (Gauge Visualization)
**a) 형태 및 구조:**
*   **Type:** Radial/Linear Gauge (선택에 따라 전환 가능, 기본은 선형 Gauge).
*   **Size:** Desktop (Lg: 600px wide), Mobile (Sm: 100% width).
*   **Grid Integration:** 컴포넌트 전체는 12-Column Grid의 6~8 컬럼을 차지하며, Clarity 상태에서는 완벽한 Grid Alignment를 유지해야 함.

**b) 색상 및 Glow 효과 (The Core Logic):**
| 상태 (Ratio) | 시각적 상태 | 색상 코드 (HEX) | Glow 효과 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| **Ratio $\le 1.01$** (Clarity) | 안전/통제 | `#6A997A` (Sage Green) | **Strong Glow** (명도 증폭) | 목표 달성. 재정적 안정성 확보. |
| **$1.01 < \text{Ratio} \le 1.05$** (Caution) | 경계/주의 | `#FFB347` (Amber/Orange) | Weak Pulse | 예측 범위 내 있으나, 목표 미달.
| **Ratio $> 1.05$** (Chaos) | 위험/불안 | `#B33939` (Deep Red) | None (Sharp/Jagged) | 예측 범위를 벗어남. 재정적 위험 발생.

**c) 타이포그래피 스펙:**
*   **Index Value (중앙):** Pretendard Bold, 48pt (Desktop).
*   **Label (Ratio):** Pretendard Medium, 20pt.
*   **Threshold Marker:** Pretendard Semibold, 14pt.

## 4. 인터랙션 및 내러티브 흐름 (Chaos $\rightarrow$ Clarity)
**a) 초기 상태 (Default/Chaos):**
*   **시각:** Gauge 바가 Deep Red로 시작하며, 바늘/인디케이터가 위험 영역(Ratio > 1.05)에 위치한다.
*   **UX:** 미묘하게 불안정하고, 불규칙한(Jagged) 선 형태를 띠어 예측 불가능성을 암시한다.
*   **텍스트:** "예측 불가능한 지출 리스크"

**b) 전환 상태 (Transition):**
*   **시각:** 사용자가 데이터를 입력하거나 프로세스가 진행됨에 따라, Deep Red 영역에서 Amber/Orange 영역으로 부드럽게 이동하며 색상이 변화한다.
*   **UX:** 변화 과정에서 시각적 '노이즈'가 점차 줄어들고, 선의 형태가 안정적으로 변하는 애니메이션을 적용한다.

**c) 최종 상태 (Clarity):**
*   **시각:** Gauge 바가 Sage Green으로 완전히 채워지며, Glow 효과가 최대화되어 빛을 발한다. 인디케이터는 1.01 이하의 안정적인 영역에 고정된다.
*   **UX:** 완벽하게 안정적이고 매끄러운(Smooth) 선 형태를 유지하며, Grid System에 완벽히 정렬되어 통제감을 극대화한다.
*   **텍스트:** "99% 예측 가능! (Ratio $\le 1.01$)"

## 5. Codary 개발 참고 사항 (QA Checkpoint)
1.  **Strict Color Adherence:** 모든 3가지 상태(Red, Amber, Green)에서 지정된 HEX 코드를 픽셀 단위로 준수할 것.
2.  **Glow Implementation:** Clarity 상태(Sage Green)에서는 CSS/SVG Glow 효과를 명도 증폭 수준으로 구현할 것.
3.  **Narrative Logic:** Chaos $\rightarrow$ Clarity의 시각적 변화(선 형태, 색상, Glow)가 스토리텔링의 핵심임을 인지하고 구현할 것.
4.  **Responsiveness:** 모바일 환경에서도 12-Column Grid의 논리를 유지하며, 시각적 메시지 전달력이 떨어지지 않도록 최적화할 것.

</create_file>

📊 평가: 완료 — SI Index Gauge 컴포넌트의 최종 디자인 스펙과 규정 준수 항목을 포함한 브리프 작성이 완료되어 개발 단계에 투입 가능합니다.
📝 다음 단계: Codary에게 `SI_Index_Gauge_Final_Design_Brief.md`를 전달하고, 컴포넌트 프로토타입 구현을 요청합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\SI_Index_Gauge_Final_Design_Brief.md
