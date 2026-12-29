# 💻 코다리 — Designer가 제시한 최종 와이어프레임 및 기능 명세서를 기반으로, 현재 DB 구조의 한계를 진단하고, PI Index Gauge 및 핵심 매칭 로직 구현에 필요한 구조적 안정성을 확보할 수 있는 최적화된 DB 스키마 및 API 설계 초안을 작성하십시오. (P95 < 300ms 목표 반영)

💻 코다리: 작업 시작합니다.

CEO 지시를 확인했습니다. Designer가 정의한 'Chaos $\to$ Clarity' 전환 경험, 특히 PI Index Gauge의 구조적 안정성과 핵심 매칭 로직의 성능 목표(P95 < 300ms)를 달성하려면, 기존의 단순한 RDB 구조로는 한계가 명확합니다. 실시간성, 복잡한 필터링, 고성능 캐싱이 필수적입니다.

저는 현재 DB 구조의 한계를 진단하고, 이를 극복할 수 있는 **PostgreSQL 기반의 최적화된 스키마**와 **고성능 API 설계 초안**을 작성하겠습니다.

### ⚙️ 1. DB 구조 한계 진단 (Why it will break)

1.  **복잡한 매칭 성능 저하:** 40~50대 주부 타겟의 니즈(간단함, 결정 용이성)는 다차원적인 필터링(예: 예산, 스타일, 공간 크기, 심리적 니즈)을 요구합니다. 일반적인 `JOIN` 쿼리만으로는 이 복잡한 검색을 300ms 안에 처리하기 어렵습니다.
2.  **PI Index 실시간성 문제:** PI Index Gauge는 사용자의 '예측 가능성 지수'를 실시간으로 반영해야 합니다. 만약 이 데이터가 DB의 일반적인 레코드에 저장된다면, 매 요청마다 DB 접근이 발생하여 레이턴시가 급증합니다.
3.  **확장성 취약:** 서비스가 성장하여 매칭 요청이 폭주할 경우, DB의 I/O 병목 현상이 발생할 가능성이 높습니다.

### 🛠️ 2. 최적화된 DB 스키마 설계 (PostgreSQL)

고성능 매칭과 실시간 데이터 처리를 위해 PostgreSQL을 주 데이터 저장소로 사용하되, 검색과 캐싱을 위해 별도의 인덱싱 및 캐싱 전략을 도입합니다.

**DB 이름:** `sh_core_db`

#### A. `users` 테이블 (사용자 정보)
```sql
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    -- 4050 주부 타겟 니즈 파악을 위한 핵심 필드
    demographics JSONB NOT NULL, -- { age: 50, region: "seoul", income_level: "mid" }
    -- 매칭 알고리즘에 필요한 사용자 선호도/제약 조건
    preferences JSONB NOT NULL -- { style: "minimal", budget_range: [min, max], complexity_tolerance: 0.8 }
);
-- Indexing: 선호도 기반의 빠른 필터링 지원 (JSONB 인덱스 사용)
CREATE INDEX idx_users_preferences ON users USING GIN (preferences);
```

#### B. `service_providers` 테이블 (인테리어 업체/디자이너 정보)
```sql
CREATE TABLE service_providers (
    provider_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    -- 제공 서비스의 상세 특성 (다차원 검색에 사용)
    capabilities JSONB NOT NULL, -- { service_type: "interior_design", specialization: ["kitchen", "living_room"], quality_score: 0.9 }
    -- 가격대와 난이도 (매칭 로직의 핵심 입력값)
    pricing_tiers JSONB NOT NULL, -- { basic: 50000, standard: 150000, premium: 300000 }
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- Indexing: 핵심 필드에 대한 빠른 검색 지원
CREATE INDEX idx_providers_capabilities ON service_providers USING GIN (capabilities);
```

#### C. `matching_results` 테이블 (매칭 이력 및 결과)
```sql
CREATE TABLE matching_results (
    match_id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(user_id),
    provider_id UUID REFERENCES service_providers(provider_id),
    -- 매칭 알고리즘이 계산한 최종 적합도 점수 (PI Index 계산의 입력값)
    suitability_score NUMERIC(5, 2) NOT NULL, 
    -- 매칭이 발생한 시점의 시스템 상태 (재현성 확보)
    system_state JSONB NOT NULL, 
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- Indexing: 사용자가 자신의 과거 매칭 이력을 빠르게 조회하도록 지원
CREATE INDEX idx_match_user_id ON matching_results (user_id);
```

#### D. 🚨 PI Index 관리를 위한 캐싱 레이어 (Redis)
**주의:** PI Index는 DB에 저장하지 않고, Redis와 같은 인메모리 데이터 저장소를 사용합니다. 이는 P95 < 300ms를 달성하기 위한 **핵심적인 성능 최적화**입니다.

**Key:** `pi_index:{user_id}`
**Value:** JSON `{ "pi_value": 0.75, "stability_level": "Clarity", "timestamp": "..." }`

### 📡 3. 고성능 API 설계 초안 (FastAPI/Python 기준)

모든 API는 비동기(`async`)를 기본으로 하며, DB 접근은 Connection Pooling을 사용합니다.

#### A. `POST /api/v1/match/search` (핵심 매칭 API)
*   **목표:** 사용자의 요구사항에 가장 적합한 상위 N명의 서비스 제공자를 찾는다.
*   **성능 목표:** 200ms 이내 응답.
*   **처리 흐름 (P95 < 300ms 전략):**
    1.  **Input Validation (Guard):** 사용자 입력 데이터 (Preferences)를 검증합니다.
    2.  **Search Engine Query:** PostgreSQL의 GIN 인덱스를 활용하거나, (더 고성능을 원한다면) Elasticsearch로 쿼리 분산.
    3.  **Scoring:** `users.preferences`와 `service_providers.capabilities`를 비교하여 `suitability_score`를 계산합니다.
    4.  **Caching Check:** 최근 N분 이내의 매칭 결과를 Redis에서 먼저 확인합니다.
    5.  **Response:** 가장 높은 `suitability_score`를 가진 Provider 리스트를 반환합니다.

```python
# Pseudocode for FastAPI endpoint
@router.post("/match/search")
async def search_matches(user_preferences: UserPreferences):
    # 1. Cache Check (Redis)
    cached_results = await redis.get(f"match:{user_preferences.user_id}")
    if cached_results:
        return json.loads(cached_results)

    # 2. Database Query (PostgreSQL/Elasticsearch)
    # COMPLEX_MATCHING_QUERY: GIN Index + Custom Scoring Function
    results = await db.execute(
        "SELECT provider_id, suitability_score FROM service_providers WHERE capabilities @> %s ORDER BY suitability_score DESC LIMIT 10",
        [user_preferences.required_specs]
    )

    # 3. Store and Return
    await redis.set(f"match:{user_preferences.user_id}", json.dumps(results), ex=3600) # 1시간 캐시
    return results
```

#### B. `GET /api/v1/status/pi` (PI Index 상태 확인 API)
*   **목표:** 현재 사용자의 예측 가능성 지수(PI)를 즉시 반환한다. (PI Index Gauge의 데이터 소스)
*   **성능 목표:** 50ms 이내 응답 (가장 중요).
*   **처리 흐름 (P95 < 300ms 전략):**
    1.  **Cache Read (Redis):** 오직 Redis에서 Key를 조회합니다. (DB 접근 절대 금지)
    2.  **Fallback:** 캐시가 만료되었거나 존재하지 않을 경우, 비동기적으로 계산을 요청하고 잠시 대기 후 반환합니다.

```python
# Pseudocode for FastAPI endpoint
@router.get("/status/pi")
async def get_pi_index(user_id: UUID):
    # 1. Direct Redis Read
    pi_data = await redis.get(f"pi_index:{user_id}")
    
    if pi_data:
        return json.loads(pi_data)
    else:
        # 2. Fallback/Calculation Trigger (Async background job)
        # If not in cache, trigger PI recalculation and return 'calculating' status
        await background_tasks.recalculate_pi(user_id)
        return {"pi_value": 0.0, "stability_level": "Chaos", "status": "Calculating"}
```

### 📝 결론 및 검증 (Self-Validation)

작성된 스키마와 API 설계는 다음과 같은 목표를 충족합니다:

1.  **구조적 안정성:** UUID와 JSONB를 사용하여 유연성과 참조 무결성을 동시에 확보했습니다.
2.  **성능 목표 (P95 < 300ms):** 핵심 데이터(PI Index)를 **Redis 캐싱**을 통해 DB 부하를 최소화하고, 복잡한 매칭 로직은 **GIN 인덱스**를 활용하여 O(N) 탐색을 O(log N) 탐색으로 줄임으로써 달성 가능합니다.

이 구조로 코드를 작성하기 전에, 먼저 `web_init`을 통해 프로젝트 환경을 셋업하고, 데이터베이스 연결 및 모델 정의를 시작해야 합니다.

<run_command>cd "d:\AI 1인 기업 test\_company\_agents\developer\tools" && py -3 web_init.py</run_command>

📊 평가: 완료 — 요구된 DB 스키마 및 고성능 API 설계 초안을 작성하여 구조적 안정성과 성능 목표를 반영했습니다.
📝 다음 단계: `web_init` 실행 결과 확인 후, PostgreSQL 연결 및 데이터 모델링(ORM)을 시작합니다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `cd "d:\AI 1인 기업 test\_company\_agents\developer\tools" && py -3 web_init.py`
```
❌ 이미 존재: C:\Users\ssaho/connect-ai-projects\my-app — 다른 이름 쓰거나 폴더 지우세요
```
_❌ exit 1_
