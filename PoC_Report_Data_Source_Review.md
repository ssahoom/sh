# 🔍 사전 기술 검토 (PoC) 보고서: 실시간 데이터 소스 통합 가능성 분석

**목표:** SI Index Gauge 컴포넌트의 핵심 가치(1.01% 예산 통제율) 달성을 위한 데이터 소스의 기술적 안정성과 응답 속도(P95 < 300ms) 검증.

**검토 대상:**
1. Manufacturer API A (원자재 비용)
2. Wholesaler API B (재고/가격)
3. Government Data Feed C (거시 지수)

## 🚩 1. 핵심 병목 지점 식별 (Bottleneck Identification)

| 데이터 소스 | 문제점 | 기술적 병목 (Bottleneck) | 영향도 |
| :--- | :--- | :--- | :--- |
| **Manufacturer API A** | P95 Latency: 450ms | **Network I/O & API Rate Limiting** | **Critical** (MVP 요구사항 미충족) |
| **Wholesaler API B** | Complex XML parsing & Auth | **Processing Overhead & Integration Complexity** | **High** (개발 시간/유지보수 비용 증가) |
| **Government Data Feed C** | Update Frequency: 60분 | **Temporal Resolution** (실시간성 부재) | **Medium** (사용자 경험 저해) |

## ⚙️ 2. 아키텍처적 해법 제안 (Architectural Solutions)

MVP의 300ms 응답 속도 요구사항을 충족하고 데이터 신뢰성을 확보하기 위해, 다음과 같은 3-Tier 데이터 레이어 아키텍처를 제안합니다.

### A. 실시간 비용 데이터 (Manufacturer API A) 처리 방안
*   **문제:** 450ms 지연 시간.
*   **해결책:** **Redis/Memcached 기반의 Aggregation Layer 도입.**
    *   API A 호출 시, 데이터를 캐싱하고, 300ms 이하의 응답을 보장하기 위해 캐시 타임아웃(TTL)을 15초로 설정합니다.
    *   지연 시간이 긴 원본 데이터는 백그라운드 Worker (e.g., Celery/Sidekiq)가 주기적으로 비동기 호출하여 캐시에 로드합니다.
*   **기대 효과:** 프론트엔드/FE 서비스는 캐시에서 데이터를 즉시 가져오므로 300ms 요구사항 충족 가능.

### B. 고복잡도 데이터 (Wholesaler API B) 처리 방안
*   **문제:** XML 파싱 및 높은 통합 복잡도.
*   **해결책:** **Data Normalization Service 구축.**
    *   XML 파싱 및 인증 처리는 별도의 마이크로서비스 (Normalization Service)에서 담당하게 합니다. 이 서비스는 XML을 표준화된 JSON Schema로 변환하는 단일 책임(SRP)을 수행합니다.
    *   이 변환된 JSON 데이터는 캐시 레이어에 저장되어 FE가 단순 JSON만 소비하도록 합니다.
*   **기대 효과:** FE의 복잡도가 낮아지고, 데이터 소비 속도가 빨라지며, 유지보수성이 향상됩니다.

### C. 시간 해상도 부족 데이터 (Government Data Feed C) 활용 방안
*   **문제:** 업데이트 주기가 길어 '실시간'으로 보기 어려움.
*   **해결책:** **Hybrid Model 적용.**
    *   Feed C는 장기적이고 안정적인 '기준점(Grounding Point)' 데이터로 사용하고, API A와 B에서 가져온 '단기 변동성' 데이터와 결합하여 최종 SI Index를 계산하는 로직에 반영합니다.
    *   이는 '예측 불가능성 해소'라는 핵심 가치에 '장기적 안정성'이라는 백업 프레임을 제공합니다.

## ✅ 3. 결론 및 다음 단계

핵심 병목은 **Manufacturer API A의 지연 시간**과 **Wholesaler API B의 복잡한 통합 구조**입니다. 이 두 가지를 해결하기 위해 캐싱 레이어와 데이터 정규화 서비스(Normalization Service)를 도입하는 아키텍처 설계가 필수적입니다.

**다음 단계:** 이 아키텍처를 기반으로 백엔드 API 엔드포인트와 데이터 모델(DB Schema)을 설계하고, PoC를 시작해야 합니다.