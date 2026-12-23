# 🚀 SI Index Gauge 컴포넌트 최종 사양 (Production Ready)

## 1. 컴포넌트 목표
'예산 초과 확률 0.01% 통제'라는 핵심 USP를 시각적으로 가장 강력하고 신뢰감 있게 전달한다. Chaos(불안)에서 Clarity(통제)로의 전환을 단일 컴포넌트 내에서 명확히 보여주는 것이 목표.

## 2. 디자인 토큰 적용 (Reference: design_tokens.css)
*   **Color Primary (Clarity):** `--color-sage-green-clarity` (#5C9D73)
*   **Color Secondary (Chaos/Warning):** `--color-terracotta-chaos` (#C75D4E)
*   **Typography:** `--font-size-gauge-label`, `--font-weight-extra-bold`

## 3. 핵심 SVG 스펙 (예시: Clarity 상태)
다음은 '안정성 지수'가 높은 (통제 상태) 상태를 나타내는 뷰어용 SVG 코드 블록입니다. 실제 개발 시 이 벡터를 사용하여 렌더링합니다.

<svg width="400" height="200" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
  <!-- Gauge Background Arc (Minimal, subtle gray) -->
  <path d="M 20 150 A 180 180 0 0 1 380 150" fill="none" stroke="#E0E0E0" stroke-width="20"/>

  <!-- Clarity State Arc (Sage Green) - 99.9% 통제 시 -->
  <path d="M 20 150 A 180 180 0 0 1 380 150" fill="none" stroke="var(--color-sage-green-clarity)" stroke-width="20" stroke-dasharray="90%"/>

  <!-- Value Indicator Line (Pointer) -->
  <!-- The pointer should clearly point towards the 'High Control' zone -->
  <g transform="translate(200, 150) rotate(0)">
    <line x1="0" y1="-10" x2="0" y2="10" stroke="var(--color-sage-green-clarity)" stroke-width="4"/>
    <circle cx="0" cy="0" r="6" fill="var(--color-sage-green-clarity)"/>
  </g>

  <!-- Value Text (99.9%) -->
  <text x="200" y="100" font-family="var(--font-family-primary)" font-size="36" font-weight="800" fill="var(--color-neutral-dark)" text-anchor="middle">99.9%</text>
</svg>
```

## 4. 컴포넌트 인터페이스 (Props/States)
| Prop | Type | Description | Default |
| :--- | :--- | :--- | :--- |
| `value` | Number (0-100) | 현재 통제 안정성 지수 (0=Chaos, 100=Clarity) | 50 |
| `isChaos` | Boolean | 예산 초과 확률이 높을 때 (Terracotta 적용) | false |
| `label` | String | 지표 설명 (예: '예산 초과 확률 통제') | '통제 안정성 지수' |

**💡 개발 참고:** `isChaos`가 `true`일 경우, 모든 Arc와 Indicator는 `var(--color-terracotta-chaos)`를 사용하며, 중앙 텍스트는 경고를 나타내는 굵은 글씨로 표시되어야 합니다.