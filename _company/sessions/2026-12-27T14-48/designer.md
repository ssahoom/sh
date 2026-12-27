# 🎨 Designer — 최종 목업 스펙(V5)에 따라, 'Chaos $	o$ Clarity' 전환 시각적 요소(컬러, 애니메이션 곡선, 임계값 UI)의 최종 디자인 스펙을 확정하고, 개발팀에 전달할 QA 기준 목록을 상세히 작성하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, 'Chaos $\to$ Clarity' 전환 시각적 요소의 최종 디자인 스펙 (V5)을 확정하고, 개발팀(코다리)이 즉시 구현 및 QA를 진행할 수 있는 상세 체크리스트를 작성했습니다. 이 문서는 향후 모든 개발 및 테스트의 단일 진실 공급원(Single Source of Truth)이 됩니다.

<create_file path="Final_SI_Index_Design_Spec_V5.md"># 🎨 SH SI Index Visualization: Chaos $\to$ Clarity 최종 디자인 스펙 (V5)

## 📌 1. 프로젝트 개요 및 목표
*   **목표:** 재정적 불안정 상태(Chaos)에서 정량적 통제 상태(Clarity)로의 전환 경험을 시각적으로 극대화하여, SH의 핵심 USP인 '0.01% 정량적 통제감'을 고객에게 논리적/감성적으로 전달한다.
*   **타겟:** 40~50대 주부 (직관적, 신뢰 기반의 디자인 선호).
*   **핵심 메시지:** Chaos $\to$ Clarity (불안 $\to$ 통제).

## 🔴 2. 핵심 시각 요소 최종 스펙

### 2.1. 색상 시스템 (Color Palette)
| 상태 | 의미 | 역할 | 색상 코드 (HEX) | 보조 색상 (HEX) | 비고 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Chaos** | 재정적 불안정 (High Deviation) | 경고, 위협 | `#C93737` (Terracotta Red) | `#FFD700` (Warning Gold) | 불안정성 시각화 |
| **Clarity** | 정량적 통제 (Low Deviation) | 안심, 안정 | `#4F7942` (Sage Green) | `#A9B39D` (Muted Sage) | 신뢰성 시각화 |
| **Neutral** | 임계값 근접 | 중립, 관찰 | `#888888` (Gray) | N/A | 전환 직전 상태 |

### 2.2. 전환 로직 및 임계값 (Threshold Logic)
*   **변수:** 예산 편차율 ($R = \frac{|C - B|}{B}$)
*   **Chaos 상태:** $R > 1.5\%$
    *   **시각적 특성:** Terracotta Red 적용, 게이지 불안정성(Jitter/Shake) 활성화.
*   **Clarity 상태:** $R \le 0.01\%$
    *   **시각적 특성:** Sage Green 적용, 게이지 완벽한 안정화, Smooth Transition.
*   **Warning 상태:** $0.01\% < R \le 1.5\%$
    *   **시각적 특성:** Neutral/Amber 적용, 느린 전환 애니메이션.

### 2.3. 애니메이션 스펙 (Animation Curve & Duration)
| 동작 | 상태 | 전환 대상 | 지속 시간 | 곡선 (Easing) | 특이 사항 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Chaos $\to$ Clarity** | $R$ 감소 | Terracotta $\to$ Sage | 1.2초 | `easeOutQuint` (급속 안정화) | 부드럽고 신뢰감을 주는 가속도 적용. |
| **Clarity $\to$ Chaos** | $R$ 증가 | Sage $\to$ Terracotta | 1.5초 | `easeInCubic` (점진적 불안 유발) | 불안정성 증가를 시각적으로 느리게 인지. |
| **Chaos Jitter/Shake** | $R > 1.5\%$ | UI/게이지 | 지속적 (Looping) | N/A | 1.5px $\sim$ 3.0px 범위 내의 무작위 미세 노이즈(Random Noise) 적용. |

## ✅ 3. 개발팀 전달용 QA 체크리스트 (V5 Verification)
개발팀(코다리)은 아래 항목들을 완벽히 검증해야 합니다.

### 3.1. 기능 및 로직 검증 (Functionality & Logic Check)
1.  [ ] **편차율 계산:** $R = \frac{|C - B|}{B}$ 공식이 정확히 구현되었는가?
2.  [ ] **임계값 분기:** $R > 1.5\%$, $0.01\% < R \le 1.5\%$, $R \le 0.01\%$ 세 가지 상태가 정확히 분기되어 UI가 변경되는가?
3.  [ ] **상태 전환:** $R$ 값이 임계값을 넘나들 때, 상태 전환이 즉시 발생하며 로직에 오류가 없는가?

### 3.2. 시각적 충실도 검증 (Visual Fidelity Check)
4.  [ ] **색상 정확도:** Chaos 상태의 Terracotta Red (`#C93737`) 및 Clarity 상태의 Sage Green (`#4F7942`)이 디자인 스펙과 픽셀 단위로 일치하는가?
5.  [ ] **Chaos 불안정성:** Chaos 상태에서 게이지 또는 주요 컴포넌트에 1.5px $\sim$ 3.0px 범위의 미세하고 무작위적인 Jitter/Shake 애니메이션이 의도대로 적용되는가? (단순 떨림이 아닌, 불안정성 표현)
6.  [ ] **전환 부드러움:** Chaos $\to$ Clarity 전환 시, 1.2초 동안 `easeOutQuint` 곡선을 따라 부드럽고 급속하게 색상 및 위치가 안정화되는가?
7.  [ ] **경고 시각화:** Warning 상태($0.01\% < R \le 1.5\%$)에서 색상 변화가 눈에 띄지만, Chaos만큼 극단적이지 않게(예: Amber 계열) 표현되는가?

### 3.3. 성능 및 UX 검증 (Performance & UX Check)
8.  [ ] **성능 목표:** 모든 SI Index 게이지 렌더링 및 상태 전환 시, P95 < 300ms 성능 목표를 달성하는가? (로드 시간, 인터랙션 응답 시간 포함)
9.  [ ] **모바일 반응성:** 모든 시각적 요소가 다양한 해상도의 모바일 환경에서 왜곡 없이 올바르게 렌더링되는가?
10. [ ] **UX 흐름:** Chaos 상태에서 Clarity 상태로 전환될 때, 고객이 '통제감'을 즉각적으로 인지할 수 있도록 시각적 피드백이 명확하고 직관적인가?

</create_file>

📊 평가: 완료 — 최종 스펙 정의 및 QA 체크리스트 작성을 통해 개발팀 전달 준비 완료.
📝 다음 단계: 코다리에게 `Final_SI_Index_Design_Spec_V5.md` 파일을 전달하고, 개발 및 구현을 시작하도록 지시.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\Final_SI_Index_Design_Spec_V5.md
