# 🎨 SI Index Gauge UI/UX 정교화 가이드 V2.0

## 🎯 목표
재정적 '불확실성(Chaos)'을 '고요한 확신(Clarity)'으로 치환하는 심리적 경험을 제공.

## 🚦 핵심 컴포넌트: SI Index Gauge
### 1. 시각적 피드백 (Color & Animation)
| 상태 | 지수 | 컬러 팔레트 | 애니메이션/효과 | 핵심 메시지 |
| :--- | :--- | :--- | :--- | :--- |
| **Chaos (불안)** | 0-20% | Deep Slate (경고) + Soft Beige (배경) | 미세한 진동(Jitter) 효과 | "통제 상실 불안"
| **Transition (과정)** | 21-80% | Soft Sage (탐색) + Warm Beige (채움) | 부드러운 채움(Flow) 애니메이션 | "예측 가능한 옵션 탐색 중"
| **Clarity (평온)** | 81-100% | Warm Beige (안정) + Soft Sage (배경) | 고요한 빛(Glow) 효과 | "99% 예측 가능한 평온함"

### 2. 레이아웃 적용 가이드 (MVP Core Flow)
**[단계 1: 옵션 선택 시 (Chaos $\to$ Transition)]**
*   **배치:** 옵션 선택 화면 하단 고정 배너.
*   **UX:** 옵션 선택 즉시, 게이지가 Deep Slate에서 Soft Sage로 부드럽게 전환됨. 이 시각적 전환 자체가 불안 완화의 시작점임을 강조.
*   **메시지:** "SH가 최적의 통제 범위(0.01% 내)를 탐색 중입니다."

**[단계 2: 최종 확정 시 (Transition $\to$ Clarity)]**
*   **배치:** 결제/확정 버튼 바로 위, 요약 정보 중앙에 가장 크게 배치.
*   **UX:** 게이지가 Warm Beige (Clarity)에 도달하면, 반드시 "예측 가능성 99.X%" 정량적 텍스트를 게이지 옆에 표시.
*   **CTA 연계:** Clarity 상태일 때만, CTA 버튼이 Warm Beige의 가장 강한 톤으로 활성화되어 행동 유도.

---
*참고: 이 가이드는 기존 sessions/2026-12-30T10-33/designer.md의 와이어프레임 요소에 심리적 깊이를 추가한 것입니다.*