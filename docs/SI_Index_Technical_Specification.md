# SI Index Gauge 핵심 기술 명세서 (V1.0)

## 1. 목적
본 문서는 SH MVP의 핵심 지표인 SI Index (Service Integrity Index)의 계산 로직, 입력/출력 스키마, 그리고 99% 정밀도 달성 기준을 정의하여, 모든 디자인, 프론트엔드, 백엔드 개발의 단일한 진실 공급원(Single Source of Truth) 역할을 수행한다.

## 2. 핵심 정의: SI Index
SI Index는 사용자가 원하는 인테리어 목표와 공급자가 제공하는 서비스가 재정적 예산 범위 내에서 얼마나 정확하게 일치하는지를 정량화한 지표이다. 이 지표는 'Chaos (재정적 불안정성)'를 'Clarity (예산 통제감)'로 전환하는 핵심 메커니즘이다.

$$
SI = 1 - \frac{|E - P|}{E}
$$

*   $E$ (Expected Cost): 사용자가 설정한 총 예산 상한선 (Input).
*   $P$ (Predicted Cost): 매칭 엔진이 계산한 해당 서비스의 예측 총비용 (Output).

**SI Index의 범위:** 0.0% (최대 예산 초과) $\to$ 100.0% (완벽한 예산 준수).

## 3. 계산 로직 상세 (매칭 엔진)
매칭 엔진은 단순히 비용만을 비교하지 않고, 다음 두 가지 가중치를 반영하여 $P$ (Predicted Cost)를 산출한다.

1.  **만족도 가중치 ($\omega_S$):** 사용자의 니즈와 서비스의 적합성 (0.6).
2.  **효율성 가중치 ($\omega_E$):** 서비스의 가성비 및 공급자의 전문성 (0.4).

**Predicted Cost ($P$) 계산 과정:**
$P = \sum_{i=1}^{N} (\text{ServiceCost}_i \times (1 - \omega_S \cdot \text{MatchScore}_i - \omega_E \cdot \text{EfficiencyScore}_i))$

*   $\text{ServiceCost}_i$: $i$번째 서비스의 기준 비용.
*   $\text{MatchScore}_i$: $\omega_S$를 반영한 니즈 일치 점수 (0.0 ~ 1.0).
*   $\text{EfficiencyScore}_i$: $\omega_E$를 반영한 효율성 점수 (0.0 ~ 1.0).

**최종 $P$ 산출:** 매칭된 모든 서비스의 최종 비용을 합산하여 사용자의 예산 $E$와 비교한다.

## 4. 99% 정밀도 달성 기준 (Critical Acceptance Criteria)

SI Index가 99%의 정밀도를 갖는다는 것은 다음의 두 가지 조건을 기술적으로 충족함을 의미한다.

### 4.1. 로직 정밀도 (Precision):
**정의:** SI Index가 99% 이상으로 계산될 때, 실제 서비스 공급자가 제시한 최종 견적($P_{actual}$)과 시스템이 예측한 비용($P$) 간의 차이가 **0.01% 이내**여야 한다.

$$\frac{|P_{actual} - P|}{P_{actual}} \le 0.0001 \quad \text{(Error Margin } \le 0.01\% \text{)}$$

이 조건은 $P$를 예측하는 매칭 엔진의 모델링 정확도를 측정하는 핵심 지표이다.

### 4.2. 성능 정밀도 (Performance):
**정의:** SI Index 계산 API의 응답 시간 지연이 특정 임계치를 초과하지 않아야 한다.
*   **P95 응답 시간:** 300ms 이하. (전체 요청의 95%가 300ms 내에 처리되어야 함).
*   **Failure Rate:** 99.9% 이상의 성공률 (시스템 장애나 계산 오류가 발생하지 않아야 함).

## 5. API 스키마 (FastAPI Endpoints)
### Endpoint: `/api/v1/si_index/calculate`
*   **Method:** `POST`
*   **Request Body (Input Schema):**
    ```json
    {
      "expected_budget_E": 1000000, // 사용자가 설정한 총 예산 상한선 (Integer)
      "user_requirements": [ /* Array of strings/objects */ ],
      "available_suppliers": [ /* Array of supplier data */ ]
    }
    ```
*   **Response Body (Output Schema):**
    ```json
    {
      "si_index": 99.5, // 계산된 SI Index (Float, 0.0 ~ 100.0)
      "predicted_cost_P": 995000, // 매칭 엔진이 예측한 총 비용 (Integer)
      "confidence_score": 0.995, // 시스템의 예측 신뢰도 (Float)
      "is_99_percent_accurate": true // 4.1. 로직 정밀도 충족 여부 (Boolean)
    }
    ```