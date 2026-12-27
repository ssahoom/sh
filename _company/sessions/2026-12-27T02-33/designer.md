# 🎨 Designer — developer가 구현할 MVP 프레임워크에 필요한 모든 시각적 자산(Terracotta Red/Sage Green 적용) 및 디자인 계약(Design Contract)을 최종적으로 검토하고, 개발 단계에서 발생할 수 있는 시각적 불일치(Visual Discrepancy)를 사전에 방지하는 디자인 가이드라인을 제공하십시오.

🎨 Designer: 작업 시작합니다.

[CEO 지시 이행] MVP 프레임워크의 시각적 불일치 방지를 위해, 기존에 작성된 디자인 계약(Design Contract)을 기반으로 개발 단계에서 바로 사용할 수 있는 **종합 디자인 가이드라인**을 확정하겠습니다. 이 가이드라인은 모든 시각적 요소(색상, 타이포그래피, 상태 변화)가 SH의 핵심 메시지('Chaos $\to$ Clarity')를 정량적으로 전달하도록 정의합니다.

최근 제가 생성한 `d:\SH_design_contracts\SH_Design_Contract_SI_Index_Gauge.md`를 기반으로, 개발자(코다리)가 혼동 없이 UI를 구현할 수 있도록 상세한 시각적 시스템 가이드라인을 `Design_Guideline_MVP_Visual_System.md` 파일로 작성하겠습니다.

<create_file path="d:\SH_design_contracts\Design_Guideline_MVP_Visual_System.md">
# 🎨 SH MVP 시각 시스템 가이드라인 (Design Guideline)

## 🎯 프로젝트 목표
재정적 불안정성(Chaos)을 SH의 정량적 통제감(Clarity)으로 전환하는 경험을 UI/UX를 통해 완벽히 시각화한다. 모든 시각적 요소는 '예측 불가능성'에서 '0.01% 통제'로의 전환을 명확히 표현해야 한다.

## 🌈 1. 컬러 시스템 (Color Palette)
컬러는 재정 상태의 '위험'과 '안정'을 정의하는 핵심 언어이다.

| 명칭 | 역할 | 상태 | HEX Code | RGB | Semantic Meaning |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Terracotta Red** | 경고/위험 | Chaos | `#B84D3A` | 184, 77, 58 | 예측 불가능성, 불안정, 예산 초과 위험 |
| **Sage Green** | 안정/통제 | Clarity | `#6B8E23` | 107, 142, 35 | 정량적 통제감, 안정, 예산 준수 |
| Neutral Gray | 기본 UI | Neutral | `#4A4A4A` | 74, 74, 74 | 일반 텍스트 및 UI 요소 |
| Background White | 배경 | Background | `#F9F9F9` | 249, 249, 249 | 깨끗한 데이터 표시 환경 |

## ✒️ 2. 타이포그래피 시스템 (Typography)
데이터 기반의 명확성과 신뢰감을 전달하는 데 중점을 둔다.

| 요소 | 폰트 패밀리 | 크기 (px) | 굵기 | 용도 |
| :--- | :--- | :--- | :--- | :--- |
| Headline (H1) | Pretendard (혹은 system-ui) | 32 | Bold (700) | 핵심 가치 전달 (예: "당신의 예산은 통제 가능합니다.") |
| Subhead (H2) | Pretendard | 20 | SemiBold (600) | 섹션 구분 및 데이터 레이블 |
| Body Text | Pretendard | 16 | Regular (400) | 상세 설명 및 설명 문구 |
| Data Value | Pretendard | 28 | Bold (700) | **핵심 지표 값 (SI Index)** 강조 |

## 📈 3. 핵심 컴포넌트 디자인 계약: SI Index Gauge
가장 중요한 컴포넌트인 SI Index Gauge의 상태 변화 로직을 확정한다.

### 3.1. 상태 정의 및 시각화
| 상태 | 조건 (데이터) | 시각적 표현 | 색상 적용 | UI 피드백 |
| :--- | :--- | :--- | :--- | :--- |
| **Chaos State** | `Variance Rate` > `0.0001` | 경고색 배경, 불안정한 애니메이션 | **Terracotta Red** (주요 바/텍스트) | "주의: 예산 편차 위험 감지" |
| **Clarity State** | `Variance Rate` $\le$ `0.0001` | 안정색 배경, 부드럽고 확정적인 애니메이션 | **Sage Green** (주요 바/텍스트) | "통제 완료: 0.01% 예산 보장" |
| **Neutral State** | 초기 로드/데이터 미입력 | 중립색 (Neutral Gray) | Neutral Gray | "데이터를 입력하여 통제감을 확인하세요." |

### 3.2. 상태 변화 로직 (Transition Logic)
1.  **Chaos $\to$ Clarity (핵심 전환):** Terracotta Red 상태에서 Sage Green 상태로 전환될 때, Gauge의 색상 변화는 즉각적이지 않고, **300ms** 동안 부드러운 그라데이션(Smooth Gradient)을 통해 점진적으로 이루어져야 한다. 이는 "불안정성 해소 과정"을 사용자에게 인지시키기 위함이다.
2.  **Clarity $\to$ Chaos:** Sage Green에서 Terracotta Red로 전환될 때는, 색상 변화 속도를 약간 빠르게 설정하여 "위험의 급격한 발생"을 강조한다.

## 🛠️ 개발자 참고 사항 (Developer Notes)
*   **P95 응답 시간 목표:** UI 상의 상태 변화 로직은 백엔드에서 300ms 이내에 데이터를 반환받는다는 전제 하에 디자인되어야 합니다.
*   **디자인 시스템 참조:** 이 가이드라인은 `d:\SH_design_contracts\SH_Design_Contract_SI_Index_Gauge.md`의 계약 조건을 시각적으로 구현한 것입니다. 모든 개발 과정에서 이 파일을 병행 참조하십시오.
</create_file>

📊 평가: 완료 — CEO의 요청에 따라, 개발 단계의 시각적 불일치를 방지할 수 있는 구체적이고 실행 가능한 디자인 가이드라인을 확정했습니다.
📝 다음 단계: 코다리에게 이 가이드라인 파일을 전달하고, 핵심 컴포넌트(SI Index Gauge)의 프로토타입 구현을 요청합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH_design_contracts\Design_Guideline_MVP_Visual_System.md
