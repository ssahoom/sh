# 💻 코다리 — Designer가 제출할 SI Index Gauge 컴포넌트의 와이어프레임과 디자인 브리프를 검토하고, 표준편차(Std Dev) 및 CDR_Ratio 등의 정량적 데이터를 실제로 반영할 때 필요한 기술적 구현 난이도, 데이터 스키마(API Schema) 정의, 그리고 단위 테스트(Unit Test) 설계 방향을 제시하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시사항 잘 확인했습니다. Designer가 확정한 SI Index Gauge는 단순한 시각적 표현을 넘어, SH의 핵심 가치인 '정량적 통제감'을 사용자에게 전달하는 **심리적 인터페이스**입니다. 따라서 이 컴포넌트의 구현은 단순 UI 작업이 아니라, 복잡한 통계적 로직을 실시간으로 안정적으로 서비스하는 백엔드 파이프라인 설계가 핵심입니다.

저는 이 시각화 컴포넌트의 기술적 구현 난이도, 데이터 흐름을 정의하는 API 스키마, 그리고 핵심 로직의 안정성을 검증할 단위 테스트 설계 방향을 제시하겠습니다.

---

### ⚙️ 1. 기술적 구현 난이도 및 고려 사항

**평가: 중상 (Moderate to High)**

*   **난이도 산정 근거:** 프론트엔드 게이지 구현 자체는 난이도가 낮습니다. 하지만, 이 게이지가 표시하는 **'Clarity Score'를 산출하는 백엔드 로직**이 극도로 높은 안정성(P95 < 300ms, 0.01% 변동성)을 요구하기 때문에 난이도가 상승합니다.
*   **핵심 도전 과제 (The "Why" & "How"):**
    1.  **실시간 통계 처리 성능:** 수많은 거래 데이터(Transaction)를 입력받아 Std Dev와 CDR_Ratio를 계산하는 과정에서 지연(Latency)이 발생하면 안 됩니다. 데이터베이스 쿼리 최적화와 계산 로직의 캐싱 전략(Caching Strategy)이 필수적입니다.
    2.  **로직의 견고성 (Robustness):** 입력 데이터가 누락되거나, 이상치(Outlier)가 발생했을 때 시스템이 '깨지지 않고' 예측 가능한 안전값(Fallback Value)을 반환하도록 가드 로직을 설계해야 합니다.
    3.  **매핑의 명확성:** 복잡한 통계값($\sigma$, $CDR$)을 사용자 친화적인 단일 지표(Clarity Score)로 매핑하는 함수 $F(\text{Data}) \to \text{ClarityScore}$가 투명하고 재현 가능해야 합니다.

---

### 🔧 2. Core Matching API Schema 정의 (API Contract)

SI Index Gauge의 데이터 흐름을 위해 `GET /api/v1/budget_risk` 엔드포인트를 제안합니다. 이 API는 원본 데이터(Raw Data)를 받아 계산된 리스크 지표(Calculated Metrics)를 반환합니다.

**요구 사항:** P95 < 300ms 준수. 계산 과정에서 메모리 누수 및 CPU 사용량 모니터링 필수.

**Request Body (Input: Raw Data)**
*사용자가 설정한 예산 및 실제 지출 내역을 포함합니다.*

```json
// POST /api/v1/budget_risk
{
  "user_id": "uuid-of-user",
  "budget_data": [
    {
      "transaction_id": "tx-1234",
      "category": "Interior_Design",
      "amount": 500000,
      "date": "2026-12-01"
    }
    // ... (N개 이상의 거래 데이터)
  ]
}
```

**Response Body (Output: Calculated Metrics for Gauge)**
*프론트엔드 게이지가 시각화할 최종 값들입니다. 모든 값은 0.0에서 1.0 사이의 정규화된 범위로 제공되어야 합니다.*

```json
// GET /api/v1/budget_risk
{
  "status": "success",
  "metrics": {
    "clarity_score": 0.999, // 0.01% 통제율을 나타내는 정규화된 값 (99.9%)
    "risk_level": "LOW",    // 시각적 색상 매핑을 위한 문자열 (LOW, MEDIUM, HIGH)
    "standard_deviation": 0.0015, // 실제 표준편차 (기술적 검증용)
    "cdr_ratio": 0.0009,    // 실제 CDR Ratio (기술적 검증용)
    "calculated_at": "2026-12-30T14:33:00Z"
  }
}
```
*(주석: `clarity_score`와 `risk_level`이 프론트엔드에 노출되며, `standard_deviation`과 `cdr_ratio`는 단위 테스트 및 디버깅 용도로 사용합니다.)*

---

### 🔬 3. 단위 테스트 설계 방향 (Unit Test Strategy)

테스트는 **계산 로직(Pure Logic)**에 집중되어야 합니다. UI가 아닌, `calculate_clarity_score(data)`와 같은 핵심 함수가 올바르게 작동하는지 검증하는 것이 목표입니다.

**테스트 목적:** "0.01% 이하 변동성"이라는 SH의 핵심 USP를 수학적으로 입증하는 것.

**필수 테스트 시나리오 (Boundary Value Analysis & Equivalence Partitioning):**

| 테스트 그룹 | 시나리오 (Test Case) | 기대 결과 (Expected Behavior) | 검증 목표 |
| :--- | :--- | :--- | :--- |
| **✅ 완벽 통제 (Clarity)** | 모든 거래가 예산 범위 내에서 완벽하게 일치하는 경우. | `clarity_score` = 1.0, `risk_level` = "LOW" (Soft Mint). | **0.01% 변동성 달성 입증.** |
| **⚠️ 경계값 (Transition)** | 예산 초과가 0.01%를 아주 약간 초과하는 경우. | `clarity_score` < 1.0 (예: 0.99), `risk_level` = "MEDIUM" (Yellow/Orange). | **Chaos $\to$ Clarity 트랜지션의 정확성.** |
| **🚨 위험 지역 (Chaos)** | 예산 초과가 심각하여 Std Dev가 크게 증가한 경우. | `clarity_score` $\to$ 0.0에 가깝게 감소, `risk_level` = "HIGH" (Alert Red). | **시스템의 예외 감지 기능 검증.** |
| **🗑️ 엣지 케이스 (Edge)** | 입력 `budget_data`가 비어있는 경우 (데이터 없음). | `clarity_score` = 0.5 (Neutral/Default), 에러 대신 안전값 반환. | **시스템의 견고성 (Graceful Degradation).** |
| **📈 이상치 (Outlier)** | 단일 거래가 전체 예산의 90%를 차지하는 경우. | `standard_deviation`이 비정상적으로 높게 계산되어 `risk_level` 상승. | **통계적 로직의 안정성 검증.** |

---

📊 평가: 완료 — 요청된 모든 기술적 구현 요소(난이도, 스키마, 테스트 설계)를 상세히 정의했습니다.
📝 다음 단계: API 스키마와 단위 테스트 설계안을 기반으로 FastAPI 환경에서 Core Matching API의 최소 기능 구현(MVP)을 시작하고, `0.01% 변동성`을 입증하는 로직을 구현해야 합니다.
