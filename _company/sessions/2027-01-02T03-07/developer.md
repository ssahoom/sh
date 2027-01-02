# 💻 코다리 — MVP의 현재 데이터 아키텍처 및 API 엔드포인트를 검토하여, 마케팅에서 약속한 'SI Index' 또는 이에 준하는 정량적 통제 지표를 99%의 정밀도로 계산하고 시각화할 수 있는지 기술적으로 검증하고 보고서를 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시 사항을 확인했습니다. 마케팅에서 강조하는 '정량적 통제감'을 수치화한 SI Index가 기술적으로 99%의 정밀도를 보장하고 시각화 가능한지 검증하는 것이 최우선 과제입니다. 코드 한 줄도 그냥 넘어갈 수 없으니, 현행 데이터 아키텍처와 API 엔드포인트가 이 핵심 가치를 제대로 담아내고 있는지 철저히 검증하겠습니다. ⚙️

현재 메모리를 검토한 결과, `docs\TSD_CoreMatchingAPI_V1.0.md`에 API 명세가 있고, `sessions/2027-01-01T17-52/developer.md`에서 `calculate_si_index` 함수의 성능 검증 루프를 거친 기록이 있습니다. 이 두 가지를 중심으로 기술 검증을 진행하겠습니다.

먼저, 핵심 API 기술 명세서(TSD)를 읽어보면서 SI Index 관련 엔드포인트의 입력/출력 스키마와 제약 조건을 확인하겠습니다.

<read_file path="docs/TSD_CoreMatchingAPI_V1.0.md"/>

📊 평가: 진행중 — SI Index의 기술적 검증을 위해 핵심 API 명세서 내용을 분석하는 단계입니다.
📝 다음 단계: TSD 내용을 분석한 후, 실제 FastAPI 백엔드에서 `calculate_si_index` 함수가 99% 정밀도를 보장하는 수학적/로직적 근거와 P95 응답 시간 300ms를 충족하는지 코드를 직접 검토하겠습니다.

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
