# 💻 코다리 — 수집된 데이터를 기반으로 BDI(Budget Deviation Index)의 핵심 로직인 'predicted_budget_deviation_risk'를 구현하기 위한 초기 데이터 스키마와 API 구조를 설계하십시오. 이때, P95 응답 시간 300ms 미만을 준수할 수 있는 구조적 안정성을 최우선으로 확보해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항에 따라 BDI 로직의 핵심인 `predicted_budget_deviation_risk`를 위한 데이터 스키마와 FastAPI API 구조를 설계하겠습니다. P95 < 300ms 목표 달성을 위해, 불필요한 I/O를 최소화하고 데이터 모델을 명확히 정의하는 것이 핵심입니다.

먼저, 현재 프로젝트의 기술 명세서(TSD)와 메인 구현 파일(`main.py`)을 확인하여 기존 구조를 파악하고, 새로운 로직을 안전하게 주입할 위치를 찾겠습니다.

<read_file path="d:\AI 1인 기업 test\docs\TSD_CoreMatchingAPI_V1.0.md"/>
<read_file path="d:\AI 1인 기업 test\app\main.py"/>

📊 평가: 진행중 — 기존 TSD와 main.py를 읽어 API 구조 설계에 필요한 컨텍스트를 파악하는 단계입니다.
📝 다음 단계: TSD와 main.py 분석 결과를 바탕으로 BDI 로직을 위한 Pydantic 모델과 FastAPI 엔드포인트 코드를 작성하고, 구조적 안정성 검증을 진행할 예정입니다.

---
## 📁 파일 액션 결과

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
📖 읽기: d:\AI 1인 기업 test\app\main.py (121줄, 4.8KB)
```
 1	from fastapi import FastAPI, HTTPException
 2	from pydantic import BaseModel
 3	import time
 4	from typing import List, Dict
 5	
 6	# --- 1. Data Models (Pydantic Schema) ---
 7	# TSD V1.0에 정의된 핵심 모델을 기반으로 정의합니다.
 8	class UserProfile(BaseModel):
 9	    """사용자 프로필 정보. (요구사항 정의에 따라 최소화)"""
10	    user_id: int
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
파일: d:\AI 1인 기업 test\app\main.py (121줄)
```
  1	from fastapi import FastAPI, HTTPException
  2	from pydantic import BaseModel
  3	import time
  4	from typing import List, Dict
  5	
  6	# --- 1. Data Models (Pydantic Schema) ---
  7	# TSD V1.0에 정의된 핵심 모델을 기반으로 정의합니다.
  8	class UserProfile(BaseModel):
  9	    """사용자 프로필 정보. (요구사항 정의에 따라 최소화)"""
 10	    user_id: int
 11	    desired_style: str
 12	    budget_range: float
 13	    location: str
 14	
 15	class InteriorItem(BaseModel):
 16	    """매칭 대상 인테리어 아이템 정보."""
 17	    item_id: int
 18	    style: str
 19	    estimated_cost: float
 20	    metadata: Dict
 21	
 22	class MatchResult(BaseModel):
 23	    """매칭 결과. Core Matching API의 최종 응답 구조."""
 24	    match_score: float
 25	    predicted_budget_deviation_risk: float  # 핵심 지표
 26	    matched_items: List[InteriorItem]
 27	    total_estimated_cost: float
 28	
 29	# --- 2. Core Logic Service Placeholder ---
 30	# 실제 DB/ML 로직이 들어갈 서비스 레이어입니다.
 31	class CoreMatchingService:
 32	    """
 33	    Core Matching API의 핵심 로직을 담당하는 서비스.
 34	    P95 < 300ms를 만족시키기 위해 고효율 알고리즘이 필요합니다.
 35	    """
 36	    def __init__(self):
 37	        # 실제 DB 세션 및 연결 풀 관리는 여기에 들어갑니다.
 38	        pass
 39	
 40	    def calculate_match_score(self, user: UserProfile, items: List[InteriorItem]) -> float:
 41	        """
 42	        사용자와 아이템 간의 매칭 점수를 계산합니다. (Dummy implementation)
 43	        """
 44	        # TODO: 실제 알고리즘 구현 (스타일 일치, 위치 근접도 등)
 45	        return sum([1 for item in items if item.style == user.desired_style]) / len(items) if items else 0.0
 46	
 47	    def calculate_budget_deviation_risk(self, user: UserProfile, matched_items: List[InteriorItem]) -> float:
 48	        """
 49	        핵심 지표: 사용자의 예산 범위 대비 예상 지출의 편차 위험도를 계산합니다.
 50	        (0.0 = 완벽 통제, 1.0 = 통제 불능)
 51	        """
 52	        total_cost = sum(item.estimated_cost for item in matched_items)
 53	        
 54	        # 예산 통제 지수(BDI)를 활용한 위험도 계산 로직 (TSD 참조)
 55	        # (Total Cost / User Budget Range) - 1.0 을 기반으로 정규화
 56	        if user.budget_range == 0:
 57	            return 1.0 # 예산 범위가 없으면 위험도 100%
 58	        
 59	        deviation_ratio = (total_cost / user.budget_range) - 1.0
 60	        
 61	        # 위험도를 0.0에서 1.0 사이로 클램핑합니다.
 62	        return max(0.0, min(1.0, deviation_ratio * 0.5 + 0.1)) # 0.1은 최소 기본 위험도
 63	
 64	    def perform_matching(self, user: UserProfile, available_items: List[InteriorItem]) -> MatchResult:
 65	        """
 66	        전체 매칭 프로세스를 실행합니다.
 67	        """
 68	        start_time = time.perf_counter()
 69	        
 70	        # 1. 매칭 점수 계산
 71	        match_score = self.calculate_match_score(user, available_items)
 72	        
 73	        # 2. 가상 매칭 결과 선정 (최적화된 쿼리 결과를 시뮬레이션)
 74	        # TODO: 실제 서비스에서는 가장 높은 match_score를 가진 항목들을 필터링합니다.
 75	        matched_items = available_items[:3] if available_items else []
 76	        
 77	        # 3. 예산 위험도 계산 (핵심!)
 78	        budget_risk = self.calculate_budget_deviation_risk(user, matched_items)
 79	        
 80	        # 4. 총 비용 계산
 81	        total_cost = sum(item.estimated_cost for item in matched_items)
 82	        
 83	        end_time = time.perf_counter()
 84	        latency_ms = (end_time - start_time) * 1000
 85	        
 86	        # 성능 검증 (Self-Verification Check)
 87	        if latency_ms > 300:
 88	             print(f"⚠️ Warning: Latency exceeded target: {latency_ms:.2f}ms")
 89	
 90	        return MatchResult(
 91	            match_score=match_score,
 92	            predicted_budget_deviation_risk=budget_risk,
 93	            matched_items=matched_items,
 94	            total_estimated_cost=total_cost
 95	        )
 96	
 97	# --- 3. FastAPI Application Setup ---
 98	app = FastAPI(
 99	    title="SH Core Matching API",
100	    description="인테리어 매칭 및 예산 통제 시스템 (P95 < 300ms 목표)"
101	)
102	
103	matching_service = CoreMatchingService()
104	
105	@app.post("/api/v1/match", response_model=MatchResult)
106	async def match_interior(user: UserProfile, available_items: List[InteriorItem]):
107	    """
108	    사용자 프로필과 사용 가능한 아이템 목록을 받아 매칭 및 예산 위험도를 반환합니다.
109	    """
110	    try:
111	        result = matching_service.perform_matching(user, available_items)
112	        return result
113	    except Exception as e:
114	        # 외부 입력(API 호출)에 대한 가드 처리 (Robustness)
115	        raise HTTPException(status_code=500, detail=f"Matching process failed: {str(e)}")
116	
117	# Health Check Endpoint (Structural Stability Check)
118	@app.get("/health")
119	async def health_check():
120	    """시스템 상태를 확인합니다."""
121	    return {"status": "ok", "service": "CoreMatchingAPI"}
```
