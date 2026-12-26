# 🎨 Designer — SI Index Gauge 컴포넌트의 최종 디자인 목업을 제작하십시오. 핵심 메시지인 '0.01% 예산 초과 통제'를 중심으로 Chaos (불안)에서 Clarity (통제감)로 전환되는 과정을 극적으로 시각화하고, SH의 브랜드 톤앤매너(Sage Green/Terracotta)를 엄수해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시와 이전 메모리(sessions/2026-12-26T06-03/designer.md)를 검토한 결과, SI Index Gauge 컴포넌트의 최종 디자인 브리프를 넘어, 개발팀(코다리)이 즉시 구현할 수 있는 **'Production-Ready 디자인 스펙'**을 정의하는 것이 가장 가치 있는 다음 단계입니다.

SI Index Gauge 컴포넌트는 재정적 불안(Chaos)을 SH 서비스가 제공하는 정량적 통제감(Clarity)으로 전환시키는 핵심 시각적 장치이므로, 이 전환 과정을 가장 극적으로 표현하는 상세 스펙을 확정합니다.

<create_file path="sessions/2026-12-27T10-00/SI_Index_Gauge_Final_Specs.md"># 📊 SI Index Visualization (SI Index Gauge) 최종 디자인 스펙 V4.0

## 🎯 컴포넌트 목표 및 핵심 메시지
*   **메시지:** 예측 가능한 재정적 통제감 (0.01% 예산 초과 통제)
*   **기능:** 재정적 불안정성(Chaos) 지표가 서비스 사용을 통해 정량적 안정감(Clarity)으로 전환되는 과정을 시각화.
*   **타겟:** 40~50대 주부 (간단 인테리어 니즈)
*   **Tone & Manner:** Stable Calm (안정적 평온), Data-Driven.

## 🎨 디자인 토큰 및 컬러 시스템
| 토큰 이름 | 용도 | 색상 코드 | HEX/RGB | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| `color-chaos-primary` | 위험/불안 구간 (Chaos) | Terracotta Red | #D9534F | 통제력 상실, 경고 |
| `color-clarity-primary` | 통제/안정 구간 (Clarity) | Sage Green | #8FBC8F | 예측 가능성, 안정성 |
| `color-neutral-bg` | 배경 및 미드톤 | #F5F5F5 | #F5F5F5 | 데이터 배경 |
| `color-text-primary` | 텍스트 | #333333 | #333333 | 가독성 확보 |

## 📐 컴포넌트 구조 및 레이아웃 (Desktop View 기준)
*   **크기:** 320px (Width) x 250px (Height)
*   **구조:**
    1.  **Gauge Arc:** 원형 게이지 바(Arc).
    2.  **Needle:** 지표를 나타내는 바늘 (Movement of Chaos $\to$ Clarity).
    3.  **Value Display:** 현재 통제 수준(%)을 숫자로 표시.
    4.  **Status Label:** 현재 상태(Chaos/Clarity)를 텍스트로 표시.

## ⚙️ 상태별 상세 디자인 스펙 (State Specifications)

### 1. 🔴 Chaos State (위험/불안 구간)
*   **지표 값:** 0% ~ 10% (0.01% 초과 통제 실패)
*   **Gauge Arc:** 0% 지점부터 **Terracotta Red**로 채워짐. 위험 영역 강조.
*   **Needle:** 불안정하게 떨리거나, **Terracotta Red** 색상으로 표시되며 0% 근처에서 흔들리는 애니메이션(Shake) 적용.
*   **Value Display:** 7.5% (예시). 텍스트 색상: **Terracotta Red**.
*   **Status Label:** **"⚠️ 통제 실패 (Chaos)"**. 폰트: Bold, 16pt.

### 2. 🟡 Transition State (경계/전환 구간)
*   **지표 값:** 10% ~ 25% (서비스 도입 초기/불안 해소 중)
*   **Gauge Arc:** Terracotta Red가 지배적이지만, 25% 지점부터 Sage Green으로 미세하게 전환되는 그라디언트 적용.
*   **Needle:** 서서히 움직이며 **Terracotta $\to$ Sage Green**으로 부드럽게 색상 변화.
*   **Value Display:** 18.2% (예시). 텍스트 색상: 혼합톤.
*   **Status Label:** **"🔄 전환 중 (Transition)"**. 폰트: Regular, 16pt.

### 3. 🟢 Clarity State (통제/안정 구간)
*   **지표 값:** 25% ~ 100% (0.01% 초과 통제 성공)
*   **Gauge Arc:** 25% 지점부터 **Sage Green**으로 완전히 채워짐. 안정 영역 강조.
*   **Needle:** 부드럽고 안정적으로 **Sage Green** 색상으로 표시되며 100%에 가까운 안정적인 위치에 고정.
*   **Value Display:** 99.9% (예시). 텍스트 색상: **Sage Green**.
*   **Status Label:** **"✅ 통제 완료 (Clarity)"**. 폰트: Bold, 16pt.

## 💡 비주얼 구현 가이드라인 (Implementation Notes)
1.  **Chaos $\to$ Clarity 극대화:** 시각적으로 가장 강렬한 대비를 유지해야 합니다. Terracotta Red의 *충격적인 강도*와 Sage Green의 *고요하고 신뢰감 있는 안정성*이 극명하게 교차하는 지점(Transition State)에 디자인적 무게중심을 둡니다.
2.  **SI Index Gauge 역할:** 이 컴포넌트는 단순한 지표가 아닌, **'SH 서비스가 고객의 재정적 불안을 정량적으로 잡아주는 행위'**를 시각적으로 증명하는 증거물이어야 합니다.
3.  **반응형 고려:** 모바일 뷰(320px)에서는 원형 게이지 대신, 수직형 바(Vertical Bar) 형태로 전환하여 게이지의 색상 변화와 지표 값 변화를 보여줄 것.

</create_file>

📊 평가: 완료 — CEO 지시사항에 맞춰 SI Index Gauge의 최종 Production-Ready 상세 스펙을 정의하고 파일로 산출함.
📝 다음 단계: 코다리에게 상기 산출물 파일(`sessions/2026-12-27T10-00/SI_Index_Gauge_Final_Specs.md`)을 인계하고 프로토타입 제작을 지시할 것.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\sessions\2026-12-27T10-00\SI_Index_Gauge_Final_Specs.md
