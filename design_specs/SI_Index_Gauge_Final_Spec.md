# 🟢 SI Index Gauge 최종 디자인 스펙 (SH)

## 🎯 목적
예측 가능한 재정적 통제감(Grounded Clarity)을 시각화하여, 타겟 고객(40-50대 주부)의 재정적 불확실성(Chaos) 해소에 기여한다.

## 🎨 디자인 철학
**톤앤매너:** Grounded Clarity (안정적, 예측 가능, 심리적 편안함)
**핵심 원칙:** 충격적 시각화 배제 $\rightarrow$ 느리고 분석적인 피드백 제공

## 🧱 레이아웃 및 구조
- **구성:** Index Gauge (중앙) $\rightarrow$ Clarity Metric (정량적 수치) $\rightarrow$ Risk Indicator (경고/통제 상태)
- **크기:** 모바일 환경에서 최소 300px 너비 보장.
- **배치:** 옵션 선택의 최종 단계에서 사용자 시야의 중심에 위치.

## 🖌️ 비주얼 규정
- **컬러 팔레트:**
    - Stability (Clarity High): `#A8B899` (Soft Sage)
    - Neutral (Clarity Medium): `#A9A9A9` (Neutral Gray)
    - Caution (Clarity Low): `#C07360` (Muted Terracotta)
    - Background: `#F5EBE0` (Warm Beige)
- **타이포:** Noto Sans KR (가독성 최우선)
- **Metric 표시 예시:** `Clarity Index: 95%`

## ⚙️ 인터랙션 및 애니메이션 (통제감 구현)
1. **Clarity 증가 시:** 게이지 채움 속도: 400ms (Ease-in-out). 변화는 **점진적이고 느리게** 이루어져야 함.
2. **Clarity 감소 시:** 게이지 변화: 급격한 변화 금지. **느린 감속(Deceleration)**을 통해 위험 상태에 도달하며, 경고색(`Muted Terracotta`)으로 전환.
3. **상호작용:** Gauge 클릭 시, 현재 예산 초과/준수 요인을 팝업/슬라이드 아웃으로 즉시 표시 (투명성 확보).