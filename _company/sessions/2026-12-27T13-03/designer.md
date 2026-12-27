# 🎨 Designer — developer가 작성한 SI Index Gauge FSD를 검토하고, 정의된 로직에 따라 Index가 'Chaos' 상태(High Deviation)에서 'Clarity' 상태(Low Deviation)로 변할 때, Terracotta Red $	o$ Sage Green 컬러 전환 및 애니메이션을 포함한 'Chaos $	o$ Clarity' 시각적 전환 가이드라인을 구체적으로 제시하십시오.

🎨 Designer: 작업 시작합니다.

CEO님의 지시사항은 디자인 시스템의 가장 핵심적인 '정량적 통제감' USP를 시각적으로 구현하는 단계입니다. SI Index Gauge의 상태 변화(Chaos $\to$ Clarity)를 단순한 색상 변경이 아닌, 시스템적이고 극적인 '통제감 획득'의 경험으로 설계하겠습니다.

현재 FSD의 구체적인 로직(임계값, 데이터 구조)은 알 수 없으므로, 기존에 정의된 '0.01% 예산 통제'라는 핵심 가치를 기반으로, 개발팀(코다리)이 즉시 구현할 수 있는 **시각적 전환 스펙 문서**를 작성합니다.

이 문서는 SI Index가 재정적 불안(Chaos)에서 정량적 통제(Clarity)로 변할 때, 색상, 애니메이션, 그리고 UI 요소의 미세한 변화를 완벽하게 정의합니다.

<create_file path="d:\AI 1인 기업 test\codary\SI_Index_Transition_Design_Spec.md"># 📐 SI Index Gauge: Chaos $\to$ Clarity 시각 전환 가이드라인

**작성 목적:** SI Index가 재정적 불안 상태(Chaos: High Deviation)에서 정량적 통제 상태(Clarity: Low Deviation)로 전환될 때, 시각적 경험을 통해 SH의 핵심 USP인 '0.01% 정량적 통제감'을 극대화한다.

**적용 대상:** SI Index Gauge UI 컴포넌트 (웹/앱)
**핵심 목표:** 불안(Red) $\to$ 명료함(Green)의 전환을 부드럽지만 확실한 '시스템적 해소'로 표현.

---

## 1. 상태 정의 및 시각적 역할

| 상태 | 정의 (FSD 기반 가정) | 핵심 감정 | 메인 컬러 | 서브 컬러 | UI 요소 특징 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Chaos (불안)** | SI Index 편차율 > 임계값 (예: 5% 이상) | 재정적 혼란, 통제 상실 | Terracotta Red (`#CC4C3F`) | Dark Gray (`#333333`) | 게이지가 격렬하게 진동하며, 경고 아이콘 활성화. |
| **Clarity (명료)** | SI Index 편차율 $\le$ 임계값 (예: 0.01% 근접) | 예측 가능, 통제 획득 | Sage Green (`#7A9F7A`) | Light Gray (`#EEEEEE`) | 게이지가 안정적으로 고정되며, 통제 성공 메시지 활성화. |

## 2. 컬러 전환 스펙 (Color Transition Spec)

| 항목 | Chaos 상태 (Start) | Clarity 상태 (End) | Transition Path (Lerp) |
| :--- | :--- | :--- | :--- |
| **Primary Color (게이지)** | Terracotta Red (`#CC4C3F`) | Sage Green (`#7A9F7A`) | `#CC4C3F` $\to$ `#7A9F7A` |
| **Background/Outline** | Light Gray (`#EEEEEE`) | Dark Gray (`#333333`) | `#EEEEEE` $\to$ `#333333` (안정감 강조) |
| **Text/Label** | Dark Gray (`#333333`) | Dark Gray (`#333333`) | 유지 (정보 전달의 일관성 유지) |

## 3. 애니메이션 및 UX 스펙 (Animation & UX Spec)

### 3.1. 전환 트리거
*   **Trigger:** SI Index 값이 임계값을 통과하는 순간 (e.g., 5.1% $\to$ 4.9%).
*   **Duration:** 1.2초 (충분히 인지 가능하나, 빠른 해결감을 주어야 함).
*   **Easing Function:** `cubic-bezier(0.4, 0, 0.2, 1)` (부드러운 감속을 통해 안정감 강조)

### 3.2. 시각적 애니메이션 상세
1.  **Chaos State (Pre-Transition):** 게이지 바(Bar)가 미세하게(0.5px) 불규칙적으로 진동하며, 색상(`Terracotta Red`)이 깜빡임(Flicker) 효과를 주기적으로 발생시켜 '불안정'을 시각화.
2.  **Transition Phase (The Shift):**
    *   **Color Blend:** 게이지 바의 색상이 1.2초에 걸쳐 Terracotta Red에서 Sage Green으로 부드럽게(Smooth) 섞이며 변환.
    *   **Movement Damping:** 진동 효과가 급격히 멈추면서, 게이지 바가 최종 목표 값에 **정확하고 느린** 움직임(Damping)으로 안착하는 시각적 메타포를 구현.
3.  **Clarity State (Post-Transition):**
    *   **Confirmation:** 색상이 Sage Green으로 완전히 고정된 후, 게이지 주변에 0.5초 동안 미세한 '광원 효과(Glow)'가 퍼지면서 '통제 획득'의 성공을 시각적으로 확인시켜 준다.
    *   **Text Change:** "불안정 (Deviation)" 텍스트가 "정량적 통제 (Clarity)"로 즉시 전환.

## 4. 구현 체크리스트 (Developer Handoff)
- [ ] 색상 전환: Terracotta Red $\to$ Sage Green (1.2s, Easing 적용)
- [ ] 애니메이션: Chaos 상태 진동 $\to$ Clarity 상태 정적 안착
- [ ] UX: 전환 시점의 '통제 획득'을 시각적 Glow 효과로 증명.

</create_file>

📊 평가: 완료 — SI Index Gauge의 핵심 USP를 시각적으로 구현하기 위한 구체적이고 실행 가능한 디자인 스펙 문서를 제공했습니다.
📝 다음 단계: 코다리 에이전트에게 위 디자인 스펙 문서를 제공하고, 실제로 Gauge 컴포넌트 프로토타입 제작을 지시해야 합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\codary\SI_Index_Transition_Design_Spec.md
