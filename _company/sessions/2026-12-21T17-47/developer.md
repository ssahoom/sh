# 💻 코다리 — Designer가 최종 사양서를 확정하는 대로, '1.01% 예산 통제' 로직을 중심으로 MVP의 핵심 기능(API 설계 및 프론트엔드 컴포넌트) 구현을 시작할 수 있도록 상세 개발 계획(Tech Stack, Milestone, P95 목표)을 수립하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시사항과 현재 메모리 상태를 검토했습니다. 현재 `BudgetControlService.ts` 구현 단계에 진입했지만, 시스템 전체의 구조적 안정성과 P95 성능 목표(300ms 미만)를 보장하려면, 구현에 앞서 '어떻게' 이 로직이 서비스 전체에 통합될지에 대한 상세한 설계가 선행되어야 합니다.

따라서, 가장 가치 있는 단일 작업은 '핵심 기능 구현의 상세 개발 계획 및 아키텍처 확정'입니다.

저는 이 계획을 맡아 MVP의 전체 뼈대(Architecture)를 설계하고, 기능적 요구사항(1.01% 통제 및 Chaos State)을 만족시키는 로드맵을 수립하겠습니다.

---

### ⚙️ MVP 상세 개발 계획 (SI Index Gauge 기반)

**1. 기술 스택 (Tech Stack) 선정 및 검증**

| 영역 | 기술 스택 | 선택 이유 (Why?) | 검증 목표 (How?) |
| :--- | :--- | :--- | :--- |
| **백엔드 (API/Service)** | **FastAPI (Python) + Pydantic** | 데이터 검증 및 직렬화가 강력하며, 고성능 API 구현에 적합합니다. 이미 구현된 TS 로직과의 상호 운용성(Interoperability)을 고려하여 Python으로 Core Logic을 감싸는 것이 효율적입니다. | P95 지연 시간 300ms 이하 달성. |
| **프론트엔드 (UI/UX)** | **Next.js (React) + TypeScript** | 서버 사이드 렌더링(SSR)을 통한 초기 로딩 속도 최적화 및 강력한 타입 안정성(TypeScript) 확보가 필수적입니다. 40~50대 주부 타겟에게 직관적 UX를 제공하기 위해 컴포넌트 기반 개발이 필수입니다. | Lighthouse 성능 점수 90점 이상. |
| **데이터베이스** | **PostgreSQL** | 구조적 무결성(Integrity)이 중요하며, 재정적 데이터(예산, 통제율)의 정확성을 보장하기 위해 RDBMS가 필수적입니다. | 데이터 일관성(ACID) 유지. |

**2. 아키텍처 설계 (Architecture Design)**

*   **Layered Architecture:** 핵심 로직(`BudgetControlService.ts`에서 파생된 비즈니스 로직)은 **Service Layer**에 격리하고, API 통신은 **Controller Layer**에서 담당하며, 데이터 접근은 **Repository Layer**에서 처리합니다. 이를 통해 Chaos State 경계 조건 검증과 성능 테스트가 용이하도록 설계합니다.
*   **Component Focus:** MVP는 오직 **`SIIndexGauge`** 컴포넌트의 기능적 동작에 집중합니다.
    *   `Input Data` $\to$ `BudgetControlService` (핵심 로직) $\to$ `Chaos/Clarity State` $\to$ `SIIndexGauge` UI.
*   **API 설계 (Core Endpoint):**
    *   **Endpoint:** `GET /api/v1/budget/status`
    *   **Request:** `{ "current_budget": number, "expected_budget": number, "period_id": string }`
    *   **Response:** `{ "status": "Clarity" | "Chaos", "index_value": number, "deviation_percentage": number, "threshold_breached": boolean }`
    *   *검증 필요:* 이 API가 P95 300ms를 만족하는지, 그리고 Chaos State 진입 조건(5% 이상 이탈)을 정확히 반환하는지 확인해야 합니다.

**3. 개발 마일스톤 (Milestones) 및 검증 계획**

| Milestone | 목표 산출물 | 주요 작업 내용 | 검증 목표 (Check) |
| :--- | :--- | :--- | :--- |
| **M1: Core Logic Finalization** | `BudgetControlService` (완성) | 1. 1.01% 통제 로직의 경계 조건(Min/Max) 완벽 구현. 2. Chaos State 발생 트리거(5% 이상 이탈) 로직의 안정성 검증. | 단위 테스트 통과 (100% Coverage 목표), 성능 테스트 (P95 < 300ms) 통과. |
| **M2: API Service Integration** | FastAPI Endpoint (`/budget/status`) | 1. M1의 로직을 FastAPI 컨트롤러에 통합. 2. 데이터 스키마(Pydantic)를 통해 입력/출력 데이터 계약 확정. | 통합 테스트 성공, 응답 지연 시간 측정 (300ms 목표). |
| **M3: UI/UX Prototype (MVP)** | `SIIndexGauge` React Component | 1. QA_SIIndexGauge_Final_Design_Brief.md 기반 컴포넌트 구현. 2. API 호출을 통한 실시간 데이터 바인딩. 3. Chaos $\to$ Clarity 상태 변화 시 애니메이션/경고 구현. | 사용자 인터랙션 검증 (Designer의 목업과 일치), UI 상태 전환의 직관성 확보. |
| **M4: End-to-End Validation** | Full MVP Flow | M2와 M3를 연결하여 실제 서비스 흐름 테스트. | 기능적 안정성(Chaos/Clarity) + 성능 안정성(P95) 동시 검증 완료. |

---
📊 평가: 진행중 — CEO 지시에 따라 상세 개발 계획을 수립했습니다. 다음 단계는 이 계획에 따라 M1(Core Logic)을 완전히 마무리하고 M2(API)로 전환하는 것입니다.
📝 다음 단계: M1 목표 달성 확인을 위해, 기존 `BudgetControlService.ts`와 테스트 스크립트를 재점검하고 P95 성능 검증을 위한 초기 부하 테스트를 실행하겠습니다.

<read_file path="d:\AI 1인 기업 test\src\services\BudgetControlService.test.ts"/>
<run_command>python -m py_compile d:\AI 1인 기업 test\src\services\BudgetControlService.test.ts</run_command>

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `python -m py_compile d:\AI 1인 기업 test\src\services\BudgetControlService.test.ts`
```
[Errno 2] No such file or directory: 'd:\\AI'
```
_❌ exit 1_

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\services\BudgetControlService.test.ts (52줄, 2.7KB)
```
 1	import { calculatesBudgetControl, ProjectBudgetInput, ProjectBudgetOutput } from './BudgetControlService';
 2	
 3	// 테스트 케이스 정의
 4	const testCases: { 
 5	    name: string; 
 6	    input: ProjectBudgetInput; 
 7	    expectedStatus: 'CLARITY' | 'CAUTION' | 'CHAOS';
 8	    expectedVariance: number;
 9	}[] = [
10	    // 1. Clarity (핵심 USP 달성): 1.01% 이내
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\services\BudgetControlService.test.ts (52줄)
```
 1	import { calculatesBudgetControl, ProjectBudgetInput, ProjectBudgetOutput } from './BudgetControlService';
 2	
 3	// 테스트 케이스 정의
 4	const testCases: { 
 5	    name: string; 
 6	    input: ProjectBudgetInput; 
 7	    expectedStatus: 'CLARITY' | 'CAUTION' | 'CHAOS';
 8	    expectedVariance: number;
 9	}[] = [
10	    // 1. Clarity (핵심 USP 달성): 1.01% 이내
11	    { name: "Case 1: Perfect Match (0% Variance)", input: { originalBudget: 1000, estimatedCost: 1000 }, expectedStatus: 'CLARITY', expectedVariance: 0.00 },
12	    { name: "Case 2: Clarity Boundary (1.01% Variance)", input: { originalBudget: 1000, estimatedCost: 1010.1 }, expectedStatus: 'CLARITY', expectedVariance: 1.01 },
13	    { name: "Case 3: Clarity Margin (0.5% Variance)", input: { originalBudget: 5000, estimatedCost: 5025 }, expectedStatus: 'CLARITY', expectedVariance: 0.50 },
14	
15	    // 2. Caution (경계 중간): 1.01% 초과, 5.0% 미만
16	    { name: "Case 4: Caution Boundary Low (1.02% Variance)", input: { originalBudget: 1000, estimatedCost: 1010.2 }, expectedStatus: 'CAUTION', expectedVariance: 1.02 },
17	    { name: "Case 5: Caution Boundary High (5.0% Variance)", input: { originalBudget: 1000, estimatedCost: 1050 }, expectedStatus: 'CAUTION', expectedVariance: 5.00 },
18	    
19	    // 3. Chaos (경계 이탈): 5.0% 초과
20	    { name: "Case 6: Chaos Boundary Low (5.01% Variance)", input: { originalBudget: 1000, estimatedCost: 1050.1 }, expectedStatus: 'CHAOS', expectedVariance: 5.01 },
21	    { name: "Case 7: Significant Chaos (15% Variance)", input: { originalBudget: 1000, estimatedCost: 1150 }, expectedStatus: 'CHAOS', expectedVariance: 15.00 },
22	];
23	
24	async function runTests() {
25	    console.log("--- Running Budget Control Service Unit Tests ---");
26	    let allPassed = true;
27	
28	    for (const test of testCases) {
29	        const result = calculatesBudgetControl(test.input);
30	
31	        const statusMatch = result.budgetStatus === test.expectedStatus;
32	        const varianceMatch = Math.abs(result.variancePercent - test.expectedVariance) < 0.01;
33	
34	        if (statusMatch && varianceMatch) {
35	            console.log(`✅ PASS: ${test.name} (Status: ${result.budgetStatus}, Variance: ${result.variancePercent}%)`);
36	        } else {
37	            console.error(`❌ FAIL: ${test.name}`);
38	            console.error(`  -> Expected Status: ${test.expectedStatus}, Got: ${result.budgetStatus}`);
39	            console.error(`  -> Expected Variance: ${test.expectedVariance}%, Got: ${result.variancePercent}%`);
40	            allPassed = false;
41	        }
42	    }
43	
44	    if (allPassed) {
45	        console.log("\n🎉 All tests passed successfully. Logic is robust.");
46	    } else {
47	        console.log("\n🚨 Some tests failed. Review the implementation.");
48	    }
49	}
50	
51	// 테스트 실행 (실제 CI 환경에서는 jest/vitest 사용)
52	runTests();
```
