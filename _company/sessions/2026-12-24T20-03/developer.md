# 💻 코다리 — Business 에이전트가 제안한 MVP 기능을 구현하기 위한 기술 스택과 아키텍처 초안을 설계하십시오. 핵심 기능(예: 이미지 업로드, 매칭 알고리즘의 기초 로직)을 중심으로, 향후 확장성을 고려한 코드 구조 및 API 엔드포인트 정의를 수행하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 검토했습니다. Business 에이전트(현빈)가 제안한 MVP 범위는 명확합니다. 핵심은 '인테리어 매칭'과 '예산 통제'라는 두 개의 거대한 축입니다.

이전 사이클에서 저는 '예산 통제'의 핵심 로직인 `calculateRiskScore`의 O(1) 성능 및 통합 테스트를 검증하는 데 집중했습니다. 이제는 이 로직을 담을 수 있는 견고한 시스템의 뼈대, 즉 아키텍처와 기술 스택을 정의하는 것이 가장 가치 있는 단일 작업입니다.

핵심 기능의 확장성과 성능(P95 < 300ms)을 최우선으로 고려하여, 모듈화된 마이크로서비스 아키텍처 초안을 설계하겠습니다.

---

### ⚙️ MVP 아키텍처 초안 설계 (System Architecture Draft)

#### 1. 기술 스택 선택 (Technology Stack Selection)

| 영역 | 기술 스택 | 선택 이유 (Why?) |
| :--- | :--- | :--- |
| **백엔드 API** | **FastAPI (Python)** | Python은 ML/AI 라이브러리(TensorFlow, PyTorch)와의 통합이 압도적으로 용이합니다. FastAPI는 비동기 처리(Async/Await)를 지원하며, Pydantic을 통한 데이터 유효성 검사가 강력하여 엔드포인트의 안정성을 보장합니다. |
| **프론트엔드** | **Next.js (React)** | 서버 사이드 렌더링(SSR) 및 정적 사이트 생성(SSG)을 지원하여 초기 로딩 속도를 최적화할 수 있습니다. SI Index Gauge와 같은 복잡하고 인터랙티브한 UI를 구현하기에 가장 적합합니다. |
| **데이터베이스** | **PostgreSQL** | 관계형 데이터의 무결성을 보장하며, 복잡한 쿼리(전문가 매칭, 재고/상품 카탈로그)를 처리하는 데 강력합니다. 확장성 측면에서 가장 신뢰할 수 있는 선택지입니다. |
| **파일/AI 처리** | **S3 + Dedicated Microservice** | 이미지 업로드는 S3를 통해 처리하고, 이미지 분석(Feature Extraction)은 별도의 Python 기반 ML 서비스(e.g., Flask/FastAPI)에서 비동기적으로 수행하도록 분리합니다. SRP(단일 책임 원칙)를 준수합니다. |

#### 2. 시스템 구성도 (Conceptual Diagram)

```mermaid
graph TD
    A[Client: Next.js Frontend] -->|REST/GraphQL| B(API Gateway/Load Balancer);
    B --> C(Backend Core: FastAPI);
    C --> D[DB: PostgreSQL];
    C --> E(Matching Service: FastAPI/ML);
    C --> F(Payment/Subscription Service);
    E --> G[Image Storage: AWS S3];
    G --> H(Image Processing Service);
    H --> E;
```

#### 3. 핵심 기능별 로직 및 엔드포인트 정의

**A. 예산 관리/SI Index Gauge (Codari 담당 영역)**
*   **목표:** 사용자의 입력(예상 비용, 현재 지출)을 받아 O(1) 복잡도로 리스크 점수를 산출.
*   **엔드포인트:**
    *   `POST /api/v1/budget/risk-score`:
        *   **Input:** `{"project_cost": number, "actual_spend": number, "risk_factors": list}`
        *   **Output:** `{"risk_score": number, "status": "Chaos" | "Clarity", "variance_percent": number}`
        *   *검증 필요:* 이 엔드포인트는 이미 `calculateRiskScore` 로직을 구현하는 중이므로, **성능 테스트가 최우선**입니다.

**B. 인테리어 매칭 및 이미지 처리 (New Feature)**
*   **목표:** 사용자가 업로드한 사진을 벡터화하고, DB의 인테리어 상품 데이터와 유사도 기반으로 매칭.
*   **엔드포인트:**
    *   `POST /api/v1/image/upload`:
        *   **Input:** `multipart/form-data` (Image File)
        *   **Action:** 파일을 S3에 업로드하고, S3 이벤트 트리거를 통해 `Image Processing Service`에 알림 전송.
        *   **Output:** `{"file_id": uuid, "status": "Processing"}`
    *   `GET /api/v1/match/recommendations/{file_id}`:
        *   **Action:** 이미지 분석 서비스가 완료된 벡터(Embedding)를 기반으로 PostgreSQL의 상품 DB를 쿼리.
        *   **Output:** `[{"item_id": uuid, "match_score": float, "name": string, "price": number}, ...]`

**C. 전문가 연결 서비스**
*   **목표:** 사용자의 요구사항과 전문가의 전문 분야를 매칭.
*   **엔드포인트:**
    *   `POST /api/v1/expert/request`:
        *   **Input:** `{"project_type": string, "budget_range": string, "desired_skill": string}`
        *   **Action:** PostgreSQL에서 조건을 만족하는 전문가 목록을 필터링하고, 요청을 생성.
        *   **Output:** `{"request_id": uuid, "available_experts": [...]}`

---

### 📝 자기 검증 루프 (Self-Verification Loop)

이 설계가 기술적으로 견고한지 확인하기 위해, 핵심 엔드포인트의 데이터 구조를 정의하는 기본 스키마를 생성하겠습니다.

<create_file path="./src/backend/schemas/budget.py">
from typing import List, Optional
from pydantic import BaseModel, Field

# SI Index Gauge Input Schema
class RiskInput(BaseModel):
    project_cost: float = Field(..., description="프로젝트의 총 예상 비용")
    actual_spend: float = Field(0.0, description="현재까지 실제 지출된 비용")
    risk_factors: List[str] = Field(default_factory=list, description="주요 리스크 요인 목록 (예: '견적 불일치', '변수 증가')")

# SI Index Gauge Output Schema
class RiskScoreOutput(BaseModel):
    risk_score: float = Field(..., description="0.0에서 1.0 사이의 리스크 점수. 낮을수록 통제됨.")
    status: str = Field(..., description="리스크 상태: 'Chaos' 또는 'Clarity'.")
    variance_percent: float = Field(..., description="예상 대비 실제 지출의 오차율 (%)")
    message: Optional[str] = Field(None, description="상태에 대한 상세 설명")
</create_file>

📊 평가: 진행중 — 아키텍처 설계는 완료되었으나, 핵심 로직인 `calculateRiskScore`의 실제 구현 및 성능 테스트가 다음 스텝으로 필요합니다.
📝 다음 단계: `RiskInput`과 `RiskScoreOutput` 스키마를 기반으로, `POST /api/v1/budget/risk-score` 엔드포인트를 FastAPI로 구현하고 단위 테스트를 수행하겠습니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\src\backend\schemas\budget.py
