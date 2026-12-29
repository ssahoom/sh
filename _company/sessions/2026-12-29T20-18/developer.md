# 💻 코다리 — Business 에이전트가 정의한 MVP 요구사항을 바탕으로, 매칭 서비스의 고수준 기술 아키텍처(High-Level Architecture)와 데이터 모델(Data Model) 초안을 작성하십시오. 특히, 사용자 입력(간단한 원하는 분위기)과 업체 매칭 로직(Matching Logic)이 어떻게 작동할지 설명하는 기능적 프로토타입 설계(Functional Prototype Design)를 포함해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 확인했습니다. Business 에이전트가 정의한 MVP 요구사항을 기반으로, 매칭 서비스의 기술적 청사진을 설계하는 작업이군요. 단순히 기능만 나열하는 건 코드 한 줄도 안 넘기는 행위입니다. '왜 이 구조가 필요한지', '이게 확장 가능하고 안정적인지'부터 검토해야 합니다. ⚙️

이 작업은 Core Matching API의 구조적 안정성을 확립하는 핵심 단계입니다. 기존 메모리에 존재하는 `docs\TSD_CoreMatchingAPI_V1.0.md`와 예산 통제 로직 설계(Clarity Score)를 통합하여, 사용자 경험과 비즈니스 목표(0.01% 통제)를 모두 충족하는 고수준 아키텍처를 설계하겠습니다.

### 🏗️ High-Level Technical Architecture (고수준 기술 아키텍처)

전체 시스템은 마이크로서비스 지향적인 구조를 채택하여, 매칭 로직과 예산 통제 로직을 분리하고 독립적인 확장이 가능하도록 설계합니다.

```mermaid
graph TD
    A[Client/UI - Next.js/React] --> B(API Gateway - Nginx/Kong);
    B --> C(User Service - Auth/Profile);
    B --> D(Matching Service - FastAPI/TS);
    B --> E(Vendor Service - CRUD/Profile);
    D --> F(Data Store - PostgreSQL);
    D --> G(Budget Risk Service - FastAPI);
    G --> F;
    E --> F;
    C --> F;

    subgraph Core Logic Flow
        U[User Input: Style/Budget] --> D;
        D --> H(Matching Algorithm - Vector Search/Filtering);
        H --> V[Matching Result: Top N Vendors];
        V --> I(Budget Risk Calculation: Clarity Score);
        I --> G;
        G --> J[Output: Clarity Score/BCI];
        J --> D;
        D --> A;
    end
```

**주요 컴포넌트 설명:**

1.  **Client/UI (Next.js/React):** 40~50대 타겟에 맞춰 결정 피로도를 최소화하는 명료한 UI를 구현합니다. SI Index Gauge 컴포넌트가 여기에 포함됩니다.
2.  **API Gateway:** 트래픽 라우팅, 인증(AuthN/AuthZ), Rate Limiting을 담당하여 백엔드 서비스의 안정성을 확보합니다.
3.  **Matching Service (핵심):** 사용자의 선호도 벡터를 입력받아, Vendor Service에서 가져온 정량화된 업체 프로필 벡터와 비교하여 최적의 매칭을 수행합니다.
4.  **Vendor Service:** 모든 인테리어 업체 데이터를 관리합니다. (경력, 서비스 범위, 가격대, 디자인 키워드 등)
5.  **Budget Risk Service (핵심):** 매칭 서비스에서 전달받은 프로젝트 예상 범위 데이터를 기반으로, **Clarity Score 99.9%**를 계산합니다. 이 서비스가 '0.01% 예산 통제'라는 핵심 가치를 정량적으로 증명합니다.

---

### 📊 Data Model Draft (데이터 모델 초안)

핵심 엔티티인 `User`, `Vendor`, `ProjectMatch`, `Preference`에 초점을 맞추었습니다. 모든 모델은 검색과 계산을 용이하게 하기 위해 **벡터 필드**와 **정량적 지표 필드**를 포함합니다.

#### 1. User (사용자)
| 필드 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `user_id` | UUID | 사용자 고유 식별자 | PK |
| `style_preference_vector` | Vector | 사용자가 원하는 분위기(예: 'Warm', 'Minimalist')를 인코딩한 벡터. | 매칭 핵심 |
| `budget_range_low` | Decimal | 최소 예산 범위 | |
| `budget_range_high` | Decimal | 최대 예산 범위 | |
| `is_subscribed` | Boolean | 구독 여부 | |

#### 2. Vendor (업체)
| 필드 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `vendor_id` | UUID | 업체 고유 식별자 | PK |
| `vendor_profile_vector` | Vector | 업체가 전문으로 하는 스타일, 재료, 경험을 인코딩한 벡터. | 매칭 핵심 |
| `avg_project_cost` | Decimal | 해당 업체가 평균적으로 진행하는 프로젝트 비용. | 정량적 지표 |
| `core_competencies` | Array<String> | 주요 역량 (예: 'Minimalist', 'Luxury', 'Eco-friendly') | |
| `vendor_rating` | Decimal | 리뷰 기반 평점. | |

#### 3. ProjectMatch (프로젝트 매칭 결과 및 리스크)
| 필드 | 타입 | 설명 | 비고 |
| :--- | :--- | :--- | :--- |
| `match_id` | UUID | 매칭 고유 식별자 | PK |
| `user_id` | UUID | 요청 사용자 | FK |
| `vendor_id` | UUID | 추천된 업체 | FK |
| `similarity_score` | Float | 두 벡터 간의 유사도 (0.0~1.0). | 매칭 결과 |
| `projected_cost_low` | Decimal | 예상 최소 비용 (Vendor 기반). | BCI 입력 |
| `projected_cost_high` | Decimal | 예상 최대 비용 (Vendor 기반). | BCI 입력 |
| **`clarity_score`** | Float | **예산 통제 지수 (0.0~100.0)**. | **핵심 가치** |

---

### 🔧 Functional Prototype Design (기능적 프로토타입 설계)

가장 중요한 것은 '사용자 입력 $\to$ 업체 매칭 $\to$ 예산 통제 확인'이라는 흐름을 어떻게 구현하느냐입니다.

**Workflow:**

1.  **User Input (Style/Budget):** 사용자가 "깔끔하고 따뜻한 스타일"과 "예산 5000만원 ~ 7000만원"을 입력합니다.
    *   *시스템 처리:* `User Service`가 이 텍스트를 NLP를 통해 **`style_preference_vector`**로 변환하고, `budget_range`를 설정합니다.
2.  **Matching Logic (Similarity Search):** `Matching Service`는 `User Preference Vector`와 `Vendor Profile Vectors`를 비교합니다.
    *   `Similarity Score`가 높은 상위 N개 업체를 필터링합니다.
    *   *결과:* 업체 A, B, C가 추천 후보로 나옵니다.
3.  **Budget Risk Check (Clarity Score Calculation):** 매칭 결과에 대해, `Matching Service`는 각 후보 업체의 `projected_cost_low`와 `projected_cost_high`를 `Budget Risk Service`로 전달합니다.
    *   `Budget Risk Service`는 다음 함수 $F(\text{Data}) \to \text{ClarityScore}$를 실행합니다.
    *   **$F(\text{Data})$의 핵심 논리:** (예시) $\text{ClarityScore} = 100 - \left( \frac{|\text{Projected High} - \text{User Budget High}|}{\text{Projected High}} \times \text{StdDev Factor} \right)$
    *   이 점수가 99.9% 근처여야 SH의 핵심 가치를 만족합니다.
4.  **Output (Presentation):** `Matching Service`는 `Similarity Score`와 `Clarity Score`를 함께 프론트엔드에 전달합니다.
    *   프론트엔드는 이를 SI Index Gauge 컴포넌트에 시각화하여 사용자에게 "이 업체는 예산 통제도가 99.9%입니다"라고 제시합니다.

이 구조를 통해, 우리는 단순히 "이 업체가 잘 어울려요"라는 주관적 결과를 내놓는 게 아니라, **"이 업체가 잘 어울리고, 예산 초과 위험이 0.01% 미만입니다"**라는 정량적이고 안정적인 결과를 제공하게 됩니다. ✅

이 아키텍처를 기반으로 초기 API 스키마와 데이터베이스 설계를 진행하겠습니다.

📊 평가: 완료 — CEO 지시사항의 모든 구성 요소(아키텍처, 데이터 모델, 기능적 프로토타입)를 기술적으로 정의했습니다.
📝 다음 단계: Core Matching API의 초기 엔드포인트 및 데이터 스키마를 TypeScript로 구현하고, 예산 리스크 계산 로직을 테스트 가능하게 작성하겠습니다.
