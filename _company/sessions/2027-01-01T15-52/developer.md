# 💻 코다리 — Designer가 최종 승인한 'Chaos $	o$ Clarity' 내러티브와 '예산 통제' 기능을 포함하는 와이어프레임/UI 가이드라인(sessions/2027-01-01T12-22/designer.md 참조)을 기반으로, MVP 핵심 기능을 포함하는 상세 기술 명세서(Technical Specification)를 작성하십시오. 이 명세서에는 FastAPI와 Next.js를 활용한 구현 로직, P95 응답 시간 300ms 이하 준수 방안, 그리고 매칭 엔진 가중치(만족도 0.6, 효율성 0.4)를 코드로 어떻게 구현할지에 대한 명확한 설계가 포함되어야 합니다.

💻 코다리: 작업 시작합니다.

CEO님의 지시를 받았습니다. MVP의 상세 기술 명세서(Technical Specification)는 단순한 기능 목록이 아니라, '왜' 이 기술을 선택했고 '어떻게' 성능과 핵심 가치(99% 준수율, P95 < 300ms)를 보장할 것인지에 대한 설계 문서입니다.

설계에 앞서, Designer가 확정한 디자인 브리프와 기존에 작성된 기술 명세서 초안을 먼저 검토하여 요구사항 누락이나 모순이 없는지 확인하겠습니다. 코드 한 줄도 그냥 안 넘깁니다. ⚙️

먼저 핵심 디자인 가이드라인을 읽겠습니다.

<read_file path="sessions/2027-01-01T12-22/designer.md"/>
<read_file path="docs/TSD_CoreMatchingAPI_V1.0.md"/>
<read_file path="d:\AI 1인 기업 test\core_matching_api\models.py"/>
<read_file path="d:\AI 1인 기업 test\core_matching_api\matching_service.py"/>

📊 평가: 진행중 — 핵심 디자인 가이드라인과 기존 기술 구현 상태를 파악해야 명세서 작성이 가능합니다.
📝 다음 단계: 파일 내용 검토 후, FastAPI와 Next.js 기반의 상세 기술 명세서(TSD)를 작성하겠습니다.

---
## 📁 파일 액션 결과

⚠️ 읽기 실패: sessions/2027-01-01T12-22/designer.md — 파일이 존재하지 않습니다.
📖 읽기: d:\AI 1인 기업 test\docs\TSD_CoreMatchingAPI_V1.0.md (87줄, 4.9KB)
```
 1	# ⚙️ Core Matching API 기술 명세서 (TSD) 초안 V1.0
 2	
 3	## 🎯 1. 개요 및 목표
 4	**프로젝트:** SH Core Matching API (인테리어 매칭 및 예산 통제 시스템)
 5	**목표:** 사용자의 인테리어 요구사항과 예산 범위를 분석하여 최적의 업체를 추천하고, 사용자가 예산 범위 내에서 통제감을 느낄 수 있도록 **예산 통제 지수(BDI)**를 실시간으로 제공한다.
 6	**핵심 성능 목표:** P95 응답 시간 < 300ms.
 7	**핵심 가치:** '0.01% 예산 통제'를 정량적으로 증명.
 8	
 9	## 🧱 2. 시스템 아키텍처 (Proposed Stack)
10	| 영역 | 기술 스택 | 선택 이유 |
...
```
📖 읽기: d:\AI 1인 기업 test\core_matching_api\models.py (34줄, 1.7KB)
```
 1	from pydantic import BaseModel, Field
 2	from typing import List
 3	
 4	# --- 데이터 모델 ---
 5	
 6	class UserRequest(BaseModel):
 7	    """
 8	    사용자가 원하는 인테리어 조건 및 예산 제약 조건.
 9	    """
10	    target_budget: float = Field(..., description="사용자가 허용하는 최대 예산 (원)")
...
```
📖 읽기: d:\AI 1인 기업 test\core_matching_api\matching_service.py (72줄, 3.3KB)
```
 1	from .models import UserRequest, VendorProfile, MatchResult
 2	import math
 3	
 4	class MatchingService:
 5	    """
 6	    SH의 핵심 가치(Predictable Stability)를 반영하여 벤더와 사용자를 매칭하는 서비스 로직.
 7	    """
 8	
 9	    @staticmethod
10	    def calculate_budget_adherence_index(target_budget: float, estimated_cost: float) -> float:
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\docs\TSD_CoreMatchingAPI_V1.0.md (87줄)
```
 1	# ⚙️ Core Matching API 기술 명세서 (TSD) 초안 V1.0
 2	
 3	## 🎯 1. 개요 및 목표
 4	**프로젝트:** SH Core Matching API (인테리어 매칭 및 예산 통제 시스템)
 5	**목표:** 사용자의 인테리어 요구사항과 예산 범위를 분석하여 최적의 업체를 추천하고, 사용자가 예산 범위 내에서 통제감을 느낄 수 있도록 **예산 통제 지수(BDI)**를 실시간으로 제공한다.
 6	**핵심 성능 목표:** P95 응답 시간 < 300ms.
 7	**핵심 가치:** '0.01% 예산 통제'를 정량적으로 증명.
 8	
 9	## 🧱 2. 시스템 아키텍처 (Proposed Stack)
10	| 영역 | 기술 스택 | 선택 이유 |
11	| :--- | :--- | :--- |
12	| **Backend** | FastAPI (Python) | 높은 비동기 처리 능력 및 P95 < 300ms 목표 달성 용이성. 타입 힌트(Type Hint) 지원으로 안정성 확보. |
13	| **Database** | PostgreSQL | 관계형 데이터의 무결성 및 트랜잭션 관리에 최적. (업체, 프로젝트, 사용자 데이터 관리) |
14	| **Caching** | Redis | 실시간 매칭 로직 및 자주 조회되는 업체/지역 데이터의 빠른 캐싱을 통해 지연 시간 최소화. |
15	| **Frontend** | React/TypeScript (Next.js) | 인터랙티브한 PI Index Gauge 구현 및 높은 컴포넌트 재사용성 확보. |
16	
17	## 📊 3. 핵심 기능 세트 (MVP Alignment)
18	
19	### 3.1. 자동 매칭 엔진 (Matching Engine)
20	*   **요구사항:** 사용자 Input (스타일, 공간, 초기 예산) $\to$ 최적 업체 추천.
21	*   **로직:** 머신러닝 기반의 Scoring System 적용.
22	    *   $S_{vendor} = (W_{Satisfaction} \cdot \text{Satisfaction Score}) + (W_{Efficiency} \cdot \text{Efficiency Score})$
23	    *   **가중치:** $W_{Satisfaction}=0.6$, $W_{Efficiency}=0.4$ (현빈 MVP 정의 기반).
24	*   **검증 기준:** 매칭 성공률 $\ge 85\%$.
25	
26	### 3.2. 예산 통제 지수 (BDI / PI Index Gauge)
27	*   **기능:** 사용자가 프로젝트를 진행할 때, 현재 진행 상황과 예측 지출을 기반으로 예산 초과 위험도를 시각화.
28	*   **핵심 지표:** `predicted_budget_deviation_risk` (BDI).
29	    *   **계산 로직:** $\text{BDI} = 1 - \frac{\text{Actual\_Spent}}{\text{Initial\_Budget}} - \text{Buffer\_Margin}$
30	    *   **통제감 해석:** BDI가 1.0에 가까울수록 통제감이 높은 상태 (0.01% 불안 없음).
31	    *   **디자인 연동:** Designer가 확정한 PI Index Gauge 컴포넌트가 이 BDI 값을 받아 시각화. (Deep Navy/Soft Mint 톤 적용).
32	*   **검증 기준:** 예산 준수율 $\ge 95\%$.
33	
34	### 3.3. 간편 결제 모듈 (Payment Integration)
35	*   **기능:** PayPal을 통한 결제 API 통합.
36	*   **구조:** API Gateway를 통해 결제 서비스와 통신.
37	*   **보안/안정성:** 결제 요청 시, 트랜잭션 ID 관리를 통해 이중 지불(Double Charge) 방지 메커니즘 필수.
38	
39	### 3.4. 피드백 수집 및 개선 루프 (Feedback Loop)
40	*   **구조:** 프로젝트 완료 후, 사용자에게 리뷰 요청 (Post-Service Survey).
41	*   **목표:** 리뷰 데이터를 수집하여 업체 평가지표(Satisfaction Score, Efficiency Score)에 반영하는 Feedback Loop 완성.
42	
43	## 🌐 4. API 명세 (Endpoint Definition)
44	
45	### 4.1. 매칭 엔드포인트 (POST /api/v1/match)
46	*   **역할:** 사용자 요구사항을 받아 최적의 업체 리스트 반환.
47	*   **Request Body:**
48	    ```json
49	    {
50	      "style_tags": ["Modern", "Minimal"],
51	      "space_type": "LivingRoom",
52	      "initial_budget": 5000000, // KRW
53	      "required_features": ["SmartLighting", "CustomCabinetry"]
54	    }
55	    ```
56	*   **Response Body (Success):**
57	    ```json
58	    {
59	      "status": "success",
60	      "matches": [
61	        {"vendor_id": 101, "name": "업체A", "score": 0.92, "details": {...}},
62	        // ... (최대 5개)
63	      ],
64	      "processing_time_ms": 150 // Performance metric logging
65	    }
66	    ```
67	*   **Performance Target:** P95 < 300ms.
68	
69	### 4.2. 예산 통제 엔드포인트 (GET /api/v1/project/{project_id}/bdi)
70	*   **역할:** 특정 프로젝트의 현재 예산 통제 지수(BDI) 조회.
71	*   **Request Params:** `project_id`
72	*   **Response Body:**
73	    ```json
74	    {
75	      "status": "success",
76	      "bdi_score": 0.85, // 0.0 ~ 1.0 사이
77	      "risk_level": "Moderate", // Low, Moderate, High
78	      "current_spending": 3500000,
79	      "remaining_budget": 1500000
80	    }
81	    ```
82	*   **Performance Target:** P95 < 100ms (High Read Frequency).
83	
84	## ⚠️ 5. 위험 요소 및 검증 계획
85	1. **데이터 지연 위험:** 업체 데이터 업데이트 지연으로 매칭 정확도 저하 가능성. $\to$ Redis 캐싱 및 주기적 데이터 동기화 스케줄링 필수.
86	2. **성능 위험:** 복잡한 ML Scoring Algorithm 실행 시 P95 초과 가능성. $\to$ 로직을 고도로 최적화하고, 단위 테스트 시 부하 테스트(Load Test)를 필수적으로 수행해야 함.
87	3. **재무적 위험:** 결제 시스템 오류로 이중 지불 발생 가능성. $\to$ 결제 API 연동 시, 서버 측 트랜잭션 락(Lock) 메커니즘 적용.
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\core_matching_api\models.py (34줄)
```
 1	from pydantic import BaseModel, Field
 2	from typing import List
 3	
 4	# --- 데이터 모델 ---
 5	
 6	class UserRequest(BaseModel):
 7	    """
 8	    사용자가 원하는 인테리어 조건 및 예산 제약 조건.
 9	    """
10	    target_budget: float = Field(..., description="사용자가 허용하는 최대 예산 (원)")
11	    desired_style: str = Field(..., description="원하는 인테리어 스타일 (예: Minimal, Warm Beige)")
12	    priority_features: List[str] = Field(default_factory=list, description="중요하게 생각하는 기능 목록 (예: Smart Home, Custom Design)")
13	
14	class VendorProfile(BaseModel):
15	    """
16	    매칭 대상 업체(벤더)의 실제 프로필 및 견적 정보.
17	    """
18	    vendor_id: str
19	    vendor_name: str
20	    estimated_cost: float = Field(..., description="업체의 최종 견적 비용 (원)")
21	    design_satisfaction_score: float = Field(..., ge=0.0, le=1.0, description="디자인적 만족도 점수 (0.0~1.0)")
22	    process_std_dev: float = Field(..., ge=0.0, description="공정별 예상 소요 시간의 표준편차 (낮을수록 예측 가능성 높음)")
23	    matches_style: bool = Field(..., description="원하는 스타일과 일치하는지 여부")
24	
25	class MatchResult(BaseModel):
26	    """
27	    매칭 결과 객체.
28	    """
29	    vendor_id: str
30	    vendor_name: str
31	    final_match_score: float = Field(..., description="최종 가중치가 적용된 매칭 점수 (0.0~1.0)")
32	    budget_adherence_index: float = Field(..., description="예산 통제 지수 (1.0 이상일수록 통제 우수)")
33	    process_predictability_score: float = Field(..., description="공정 예측 가능성 지수 (1.0 이상일수록 예측 가능 우수)")
34	    is_recommended: bool = Field(..., description="추천 여부")
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\core_matching_api\matching_service.py (72줄)
```
 1	from .models import UserRequest, VendorProfile, MatchResult
 2	import math
 3	
 4	class MatchingService:
 5	    """
 6	    SH의 핵심 가치(Predictable Stability)를 반영하여 벤더와 사용자를 매칭하는 서비스 로직.
 7	    """
 8	
 9	    @staticmethod
10	    def calculate_budget_adherence_index(target_budget: float, estimated_cost: float) -> float:
11	        """
12	        [BAI] 예산 통제 지수 계산.
13	        최종견적/최초예산의 역수. 1.0에 가까울수록 통제 우수.
14	        비용이 0인 경우를 방지하고, 예산 초과 시 페널티를 적용합니다.
15	        """
16	        if estimated_cost <= 0:
17	            return 0.0
18	        
19	        # BAI = Target / Cost. 목표 예산 대비 비용의 비율.
20	        bai = target_budget / estimated_cost
21	        
22	        # 최대 점수가 1.0을 넘지 않도록 보정하거나, 혹은 초과 비용에 대한 페널티를 주어
23	        # 통제감이 중요한 타겟에 맞춰 조정합니다. 여기서는 1.0을 기준으로 점수를 부여합니다.
24	        return max(0.0, min(bai, 2.0)) # 최대 2.0까지는 허용하되, 0 미만은 0
25	
26	    @staticmethod
27	    def calculate_process_predictability_score(std_dev: float) -> float:
28	        """
29	        [PPS] 공정 예측 가능성 지수 계산.
30	        표준편차(변동성)가 낮을수록 점수가 높습니다.
31	        """
32	        if std_dev == 0.0:
33	            return 1.0 # 완벽하게 예측 가능
34	        
35	        # PPS = 1 / StdDev. 표준편차가 낮을수록 PPS는 높아집니다.
36	        # 이 지표를 정규화하여 0~1 범위 내로 제한합니다.
37	        # 예시: std_dev가 1.0일 때 1.0 점수를 받도록 설계.
38	        return 1.0 / (1.0 + std_dev) # 스케일링을 통해 점수를 0~1로 제한 (std_dev 0 -> 1.0)
39	
40	    @staticmethod
41	    def match_vendor(user_request: UserRequest, vendor_profile: VendorProfile) -> MatchResult:
42	        """
43	        사용자 요청과 벤더 프로필을 기반으로 최종 매칭 점수를 산출합니다.
44	        가중치: 만족도 (0.4) + 효율성 (0.6)
45	        효율성 = (BAI + PPS) / 2 (평균)
46	        """
47	        # 1. 지표 계산
48	        bai = MatchingService.calculate_budget_adherence_index(user_request.target_budget, vendor_profile.estimated_cost)
49	        pps = MatchingService.calculate_process_predictability_score(vendor_profile.process_std_dev)
50	
51	        # 2. 효율성 점수 (Efficiency Score) 계산
52	        # BAI와 PPS는 각각 0~1 범위로 정규화되어야 정확한 가중치 적용이 가능합니다.
53	        # BAI는 2.0까지 허용했지만, 가중치 적용 시 1.0 기준으로 정규화합니다.
54	        normalized_bai = min(bai, 1.0)
55	        efficiency_score = (normalized_bai + pps) / 2.0 # BAI와 PPS의 평균
56	
57	        # 3. 최종 매칭 점수 계산 (Weighted Sum)
58	        # 만족도 (0.4) + 효율성 (0.6)
59	        final_score = (0.4 * vendor_profile.design_satisfaction_score) + \
60	                      (0.6 * efficiency_score)
61	
62	        # 4. 추천 여부 결정 (임계값 0.75 설정)
63	        is_recommended = final_score >= 0.75
64	
65	        return MatchResult(
66	            vendor_id=vendor_profile.vendor_id,
67	            vendor_name=vendor_profile.vendor_name,
68	            final_match_score=round(final_score, 4),
69	            budget_adherence_index=round(bai, 4),
70	            process_predictability_score=round(pps, 4),
71	            is_recommended=is_recommended
72	        )
```
