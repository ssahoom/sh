# 🎨 Designer — 최종 확정된 'SH 랜딩 페이지 목업 및 디자인 시스템 인계 가이드(V1.0)'와 'SH 브랜드 비주얼 디자인 시스템 가이드(Final Assets)'를 활용하여, 개발자가 즉시 사용할 수 있는 Production-Ready 상태의 최종 UI/UX 자산(Design Tokens, Component Specs 포함)을 패키징하고 개발팀에 전달하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, 'SH 랜딩 페이지 목업 및 디자인 시스템 인계 가이드(V1.0)'와 'SH 브랜드 비주얼 디자인 시스템 가이드(Final Assets)'를 종합하여 개발팀이 즉시 사용할 수 있는 Production-Ready 최종 UI/UX 자산 패키지를 완성하고 전달합니다.

핵심 목표인 'Chaos $\rightarrow$ Clarity' 시각화 원칙과 '0.01% 예산 초과 통제' USP를 Design Token 및 Component Specification에 완벽하게 녹여냈습니다.

<create_file path="d:\AI 1인 기업 test\Production_Ready_Design_Assets_V3.0.md"># 🎨 SH Production-Ready Design Assets Handoff (V3.0)

## 🚀 1. 프로젝트 개요 및 목표

**프로젝트:** SH MVP 랜딩 페이지 및 핵심 컴포넌트
**핵심 USP:** 예측 가능한 재정적 통제감 (예산 초과 확률 0.01% 통제)
**시각적 목표:** 재정적 불안정(Chaos)을 정량적 안정감(Clarity)으로 전환시키는 경험 시각화.
**브랜드 톤:** Stable Calm (신뢰성, 명료성, 정밀함)
**타겟 청중:** 40~50대 주부 (간단 인테리어 니즈)

---

## 🌈 2. 디자인 토큰 (Design Tokens)

모든 색상 및 타이포그래피는 아래 토큰을 기준으로 사용되어야 합니다.

### 2.1. Color Palette
| 토큰명 | Hex Code | 용도 | 비고 |
| :--- | :--- | :--- | :--- |
| `color-primary-sage` | `#4A7C69` | 주 액션, 안정성, 배경의 주요 강조색 | Stable Calm의 핵심 색상 |
| `color-secondary-terra` | `#C96D4D` | 보조 강조, 긍정적 변화, 액센트 | 따뜻함과 깊이 부여 |
| `color-chaos-alert` | `#E74C3C` | 위험, 경고, 재정적 불안정 시각화 | 'Chaos' 상태 표시 (경고색) |
| `color-clarity-base` | `#F5F7F9` | 배경, 명료함, 데이터 영역의 기본 색상 | Clarity의 기반 |
| `color-text-dark` | `#2C3E50` | 본문 텍스트, 신뢰감 있는 정돈된 톤 | |
| `color-border-light` | `#D9D9D9` | 컴포넌트 경계선, 구분선 | |

### 2.2. Typography
**폰트 패밀리:** Pretendard (가독성 및 모던함 중시)
**기본 설정:**
*   `font-family`: Pretendard, sans-serif
*   `base-size`: 16px
*   `line-height`: 1.5

**사이즈 스케일:**
| 토큰명 | 크기 (px) | 용도 | Weight |
| :--- | :--- | :--- | :--- |
| `font-h1` | 48px | 메인 헤드라인 (USP 강조) | Bold (700) |
| `font-h2` | 32px | 섹션 제목 | SemiBold (600) |
| `font-body-lg` | 20px | 핵심 메시지, CTA 주변 설명 | Medium (500) |
| `font-body-md` | 16px | 일반 본문 | Regular (400) |
| `font-caption` | 12px | 보조 정보, 데이터 라벨 | Regular (400) |

---

## ⚙️ 3. 컴포넌트 스펙 (Component Specs)

### 3.1. SI Index Gauge (핵심 컴포넌트)
**목표:** '예산 초과 확률 0.01% 통제'를 가장 신뢰감 있고 직관적으로 전달.
**구조:**
1.  **Gauge Container:** `width: 100%`, `height: 150px`. 배경은 `color-clarity-base`.
2.  **Value Display:** 현재 통제 수준을 숫자로 표시. (`font-h1` 적용).
3.  **Visualization Arc:** 반원 형태의 그래프.
    *   **Chaos State (경고):** 확률이 높을 때. Arc는 `color-chaos-alert`로 채워지며, 붉은색 경계선(`border: 2px solid #E74C3C`)이 강조됨.
    *   **Clarity State (통제):** 확률이 낮을 때 (SH의 USP 영역). Arc는 `color-primary-sage`로 채워지며, 부드러운 안정감을 줌.
4.  **Labeling:** Gauge 아래에 `0.01% 통제 달성`과 같은 핵심 메시지를 `font-body-lg`로 배치.

### 3.2. Pricing Card (가격 페이지)
**목표:** Basic/Premium 플랜의 가치 차이를 '통제력'으로 시각화.
**스타일:**
*   **Card Background:** `color-clarity-base` (깨끗함).
*   **Basic Plan:** `color-border-light` 경계선. 가격은 `color-text-dark`.
*   **Premium Plan (Highlight):** `color-primary-sage` 배경의 미세한 그라데이션 또는 박스 쉐도우 적용. **"최대 통제력"** 문구 강조.
*   **Feature List:** 각 기능 항목 옆에 작은 체크마크 아이콘 사용. 통제력 관련 기능(예: '실시간 초과율 예측')은 `color-secondary-terra`로 하이라이트 처리.

### 3.3. CTA Button (Call to Action)
**목표:** 사용자의 불안감을 해소하는 '행동'으로 유도.
**스펙:**
*   **Primary CTA:** `color-primary-sage` 배경, `color-clarity-base` 텍스트. `padding: 14px 30px`. Hover 시 미세하게 밝아지며 안정적인 느낌을 줌.
*   **Secondary CTA:** `color-secondary-terra` 테두리, 투명한 배경. '자세히 알아보기'와 같이 낮은 행동 의도의 CTA에 사용.

---
## 📎 4. 인계 사항 (Developer Checklist)

1.  **Design Tokens 구현:** 모든 UI 요소에 상기 토큰을 적용하여 디자인 일관성 확보.
2.  **SI Index Gauge 구현:** Gauge 컴포넌트의 로직(Chaos $\rightarrow$ Clarity)과 시각적 상태 전환을 최우선으로 구현.
3.  **KPI 추적 준비:** CTA 클릭률 및 저장률 추적을 위한 이벤트 레이어 마크업을 모든 CTA에 선행 적용.
4.  **테스트 환경:** Sage Green/Terracotta가 주는 신뢰감 있는 분위기가 40~50대 주부 타겟에게 명확하게 전달되는지 UX 검증 필요.
</create_file>

📊 평가: 완료 — 모든 디자인 컨셉, 토큰, 컴포넌트 스펙을 개발자가 즉시 활용할 수 있는 Production-Ready 문서로 패키징하여 최종 인계를 완료했습니다.
📝 다음 단계: 개발팀과 협의하여 `d:\AI 1인 기업 test\Production_Ready_Design_Assets_V3.0.md`를 기반으로 프로토타입 개발 착수 및 1차 피드백 수렴.

---
## 📁 파일 액션 결과

✏️ 덮어씀: d:\AI 1인 기업 test\Production_Ready_Design_Assets_V3.0.md
