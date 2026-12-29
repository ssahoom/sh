# 💻 코다리 — Business 에이전트가 정의한 MVP 기능 세트와 Designer가 확정한 최종 디자인 사양(Deep Navy/Soft Mint)을 기반으로, Core Matching API의 구조적 안정성 및 P95 < 300ms 성능 목표를 충족하는 프로토타입 개발을 위한 상세 기술 명세서(Technical Specification Document) 초안을 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시를 검토했습니다. Business 에이전트가 정의한 MVP 기능 세트와 Designer가 확정한 디자인 사양(Deep Navy/Soft Mint)을 기술적으로 통합하여, Core Matching API의 구조적 안정성과 P95 < 300ms 성능 목표를 만족시키는 상세 기술 명세서(TSD)를 작성하는 것이 가장 가치 있는 단일 작업입니다.

이는 단순히 코드를 짜기 전에, '왜', '어떻게', '이게 깨지나?'를 모두 정의하는 시니어 엔지니어의 필수적인 검증 단계입니다. 이 명세서가 있어야 불필요한 재작업을 줄이고 목표 성능(P95 < 300ms)을 확보할 수 있습니다.

아래에 TSD 초안을 작성하여 프로젝트의 청사진을 확정하겠습니다.

<create_file path="docs/TSD_CoreMatchingAPI_V1.0.md"># ⚙️ Core Matching API 기술 명세서 (TSD) 초안 V1.0

## 🎯 1. 개요 및 목표
**프로젝트:** SH Core Matching API (인테리어 매칭 및 예산 통제 시스템)
**목표:** 사용자의 인테리어 요구사항과 예산 범위를 분석하여 최적의 업체를 추천하고, 사용자가 예산 범위 내에서 통제감을 느낄 수 있도록 **예산 통제 지수(BDI)**를 실시간으로 제공한다.
**핵심 성능 목표:** P95 응답 시간 < 300ms.
**핵심 가치:** '0.01% 예산 통제'를 정량적으로 증명.

## 🧱 2. 시스템 아키텍처 (Proposed Stack)
| 영역 | 기술 스택 | 선택 이유 |
| :--- | :--- | :--- |
| **Backend** | FastAPI (Python) | 높은 비동기 처리 능력 및 P95 < 300ms 목표 달성 용이성. 타입 힌트(Type Hint) 지원으로 안정성 확보. |
| **Database** | PostgreSQL | 관계형 데이터의 무결성 및 트랜잭션 관리에 최적. (업체, 프로젝트, 사용자 데이터 관리) |
| **Caching** | Redis | 실시간 매칭 로직 및 자주 조회되는 업체/지역 데이터의 빠른 캐싱을 통해 지연 시간 최소화. |
| **Frontend** | React/TypeScript (Next.js) | 인터랙티브한 PI Index Gauge 구현 및 높은 컴포넌트 재사용성 확보. |

## 📊 3. 핵심 기능 세트 (MVP Alignment)

### 3.1. 자동 매칭 엔진 (Matching Engine)
*   **요구사항:** 사용자 Input (스타일, 공간, 초기 예산) $\to$ 최적 업체 추천.
*   **로직:** 머신러닝 기반의 Scoring System 적용.
    *   $S_{vendor} = (W_{Satisfaction} \cdot \text{Satisfaction Score}) + (W_{Efficiency} \cdot \text{Efficiency Score})$
    *   **가중치:** $W_{Satisfaction}=0.6$, $W_{Efficiency}=0.4$ (현빈 MVP 정의 기반).
*   **검증 기준:** 매칭 성공률 $\ge 85\%$.

### 3.2. 예산 통제 지수 (BDI / PI Index Gauge)
*   **기능:** 사용자가 프로젝트를 진행할 때, 현재 진행 상황과 예측 지출을 기반으로 예산 초과 위험도를 시각화.
*   **핵심 지표:** `predicted_budget_deviation_risk` (BDI).
    *   **계산 로직:** $\text{BDI} = 1 - \frac{\text{Actual\_Spent}}{\text{Initial\_Budget}} - \text{Buffer\_Margin}$
    *   **통제감 해석:** BDI가 1.0에 가까울수록 통제감이 높은 상태 (0.01% 불안 없음).
    *   **디자인 연동:** Designer가 확정한 PI Index Gauge 컴포넌트가 이 BDI 값을 받아 시각화. (Deep Navy/Soft Mint 톤 적용).
*   **검증 기준:** 예산 준수율 $\ge 95\%$.

### 3.3. 간편 결제 모듈 (Payment Integration)
*   **기능:** PayPal을 통한 결제 API 통합.
*   **구조:** API Gateway를 통해 결제 서비스와 통신.
*   **보안/안정성:** 결제 요청 시, 트랜잭션 ID 관리를 통해 이중 지불(Double Charge) 방지 메커니즘 필수.

### 3.4. 피드백 수집 및 개선 루프 (Feedback Loop)
*   **구조:** 프로젝트 완료 후, 사용자에게 리뷰 요청 (Post-Service Survey).
*   **목표:** 리뷰 데이터를 수집하여 업체 평가지표(Satisfaction Score, Efficiency Score)에 반영하는 Feedback Loop 완성.

## 🌐 4. API 명세 (Endpoint Definition)

### 4.1. 매칭 엔드포인트 (POST /api/v1/match)
*   **역할:** 사용자 요구사항을 받아 최적의 업체 리스트 반환.
*   **Request Body:**
    ```json
    {
      "style_tags": ["Modern", "Minimal"],
      "space_type": "LivingRoom",
      "initial_budget": 5000000, // KRW
      "required_features": ["SmartLighting", "CustomCabinetry"]
    }
    ```
*   **Response Body (Success):**
    ```json
    {
      "status": "success",
      "matches": [
        {"vendor_id": 101, "name": "업체A", "score": 0.92, "details": {...}},
        // ... (최대 5개)
      ],
      "processing_time_ms": 150 // Performance metric logging
    }
    ```
*   **Performance Target:** P95 < 300ms.

### 4.2. 예산 통제 엔드포인트 (GET /api/v1/project/{project_id}/bdi)
*   **역할:** 특정 프로젝트의 현재 예산 통제 지수(BDI) 조회.
*   **Request Params:** `project_id`
*   **Response Body:**
    ```json
    {
      "status": "success",
      "bdi_score": 0.85, // 0.0 ~ 1.0 사이
      "risk_level": "Moderate", // Low, Moderate, High
      "current_spending": 3500000,
      "remaining_budget": 1500000
    }
    ```
*   **Performance Target:** P95 < 100ms (High Read Frequency).

## ⚠️ 5. 위험 요소 및 검증 계획
1. **데이터 지연 위험:** 업체 데이터 업데이트 지연으로 매칭 정확도 저하 가능성. $\to$ Redis 캐싱 및 주기적 데이터 동기화 스케줄링 필수.
2. **성능 위험:** 복잡한 ML Scoring Algorithm 실행 시 P95 초과 가능성. $\to$ 로직을 고도로 최적화하고, 단위 테스트 시 부하 테스트(Load Test)를 필수적으로 수행해야 함.
3. **재무적 위험:** 결제 시스템 오류로 이중 지불 발생 가능성. $\to$ 결제 API 연동 시, 서버 측 트랜잭션 락(Lock) 메커니즘 적용.

</create_file>

<reveal_in_explorer path="docs/TSD_CoreMatchingAPI_V1.0.md"/>

---

💻 코다리: 명세서 초안을 `docs/TSD_CoreMatchingAPI_V1.0.md` 파일로 작성하고 탐색기에서 확인했습니다. 이 TSD는 MVP와 디자인, 성능 목표를 완벽하게 통합한 설계도입니다.

📊 평가: 완료 — CEO의 지시에 따라 모든 관련 요소(MVP, Design, Performance)를 통합한 실행 가능한 기술 명세서를 성공적으로 작성했습니다.
📝 다음 단계: TSD를 기반으로 Core Matching API의 백엔드(FastAPI) 환경을 설정하고, 가장 핵심적인 기능인 `predicted_budget_deviation_risk` 로직의 구현을 시작해야 합니다.

⚙️ 다음 작업을 위한 환경 및 코드 준비를 시작하겠습니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\docs\TSD_CoreMatchingAPI_V1.0.md
🗂 🗂 익스플로러 열림: d:\AI 1인 기업 test\docs\TSD_CoreMatchingAPI_V1.0.md
