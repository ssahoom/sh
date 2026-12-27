# 🎨 Designer — 코다리가 정의한 SI Index Gauge의 수학적 모델($R = \frac{|C - B|}{B}$)과 상태 정의(Chaos/Clarity)를 기반으로, Terracotta Red에서 Sage Green으로의 시각적 전환(컬러, 애니메이션 곡선, 임계값 UI)에 대한 최종적이고 정량화된 디자인 스펙을 완성하십시오. 개발팀이 바로 구현할 수 있도록 구체적인 파라미터(예: 전환 시간, 색상 코드, 애니메이션 유형)를 명시해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO 지시에 따라 SI Index Gauge의 Chaos $\to$ Clarity 시각적 전환을 개발팀이 즉시 구현할 수 있도록 모든 요소를 정량화한 최종 디자인 스펙을 `SI_Index_Transition_Design_Spec.md` 파일에 반영하고 확정합니다.

<edit_file path="d:\AI 1인 기업 test\codary\SI_Index_Transition_Design_Spec.md">
<find>SI Index Gauge: Chaos $\to$ Clarity 시각 전환 가이드라인</find>
<replace># SI Index Gauge: Chaos $\to$ Clarity 시각 전환 가이드라인 (최종 확정 스펙 V2.0)

## 1. 목표 및 핵심 USP
*   **목표:** 재정적 불안정성(Chaos)에서 정량적 통제감(Clarity)으로의 전환을 시각적, 애니메이션적으로 극대화하여, SH의 핵심 USP인 '0.01% 예산 편차율'의 신뢰성을 사용자 경험으로 증명한다.
*   **핵심 상태:**
    *   **Chaos (불안):** 예산 편차율($R$)이 임계값 초과 시 (High Deviation).
    *   **Clarity (통제):** 예산 편차율($R$)이 임계값 근접 시 (Low Deviation).

## 2. 정량적 수학적 임계값 정의
*   **수학적 모델:** $R = \frac{|C - B|}{B}$
*   **Chaos 상태 임계값 (Red Zone):** $R > 1.5\%$ (심각한 통제 상실)
*   **경고 상태 임계값 (Warning Zone):** $0.5\% < R \le 1.5\%$ (주의 필요)
*   **Clarity 상태 임계값 (Green Zone):** $R \le 0.5\%$ (정량적 통제 상태)
*   **최상태 임계값 (Optimal):** $R \le 0.01\%$ (0.01% USP 달성)

## 3. 시각적 디자인 파라미터 (Visual Design Parameters)
### 3.1. 컬러 정의 (Color Palette)
| 상태 | 역할 | 색상명 | Hex Code | RGB | 용도 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Chaos | 재정적 불안 | Terracotta Red | `#C7433E` | (199, 67, 62) | Gauge 배경, Chaos 상태 인디케이터 |
| Clarity | 정량적 통제 | Sage Green | `#689D6D` | (104, 157, 109) | Gauge 전면, Clarity 상태 인디케이터 |
| Neutral | 기준/경계 | Light Gray | `#E0E0E0` | (224, 224, 224) | Gauge 배경, 임계값 선 |

### 3.2. 애니메이션 전환 스펙 (Transition Animation Spec)
*   **전환 트리거:** $R$ 값이 Chaos $\to$ Clarity 임계값을 통과하는 순간.
*   **총 전환 시간 (Duration):** 1.2초 (사용자에게 감정적 변화를 인지시킬 수 있는 최소 시간)
*   **타이밍 함수 (Easing Curve):** `ease-out-cubic` (급격한 변화 후 안정적으로 수렴하는 느낌을 주어 '통제'의 느낌 강화)
*   **애니메이션 유형:**
    *   **컬러 전환:** 색상이 즉시 바뀌는 것이 아니라, 1.2초 동안 `#C7433E`에서 `#689D6D`로 부드럽게 페이드 인/아웃 되는 그라데이션 효과 적용.
    *   **Gauge 움직임:** 바늘 또는 게이지가 부드럽게 중앙(Clarity)으로 수렴하는 움직임 구현 (Spring/Damping 효과 적용 권장).

## 4. UI 컴포넌트 동작 정의 (Component Behavior)
*   **Chaos 상태 시각화:**
    *   게이지 바/바늘이 Terracotta Red로 표시.
    *   UI 텍스트에 'Chaos' 레이블 및 해당 $R$ 값 표시.
    *   (선택적) 게이지 주변에 미세한 노이즈/흔들림 애니메이션 적용 (불안정성 시각화).
*   **Clarity 상태 시각화:**
    *   게이지 바/바늘이 Sage Green로 표시.
    *   UI 텍스트에 'Clarity' 레이블 및 해당 $R$ 값 표시.
    *   (선택적) 게이지 주변에 안정적인 미세 진동 애니메이션 적용 (안정감 시각화).

## 5. 개발자 참고 사항
*   **성능 목표:** 모든 상태 전환 및 렌더링은 P95 < 300ms를 엄격히 준수해야 합니다.
*   **프레임워크:** Next.js 환경에서 CSS Transitions 또는 Framer Motion 등의 라이브러리를 활용하여 구현.
</replace>

📊 평가: 완료 — CEO 지시사항에 따라 정량적인 디자인 파라미터와 로직을 최종 확정하여 개발팀 전달 준비가 완료되었습니다.
📝 다음 단계: 코다리 에이전트에게 최종 확정된 SI Index Gauge 디자인 스펙(V2.0)을 전달하여 프로토타입 개발을 시작하도록 지시합니다.
