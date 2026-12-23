# 💻 코다리 — 최종 승인된 'SH Cost Simulator MVP 디자인 브리프' 및 'SI Index Gauge 컴포넌트 상세 디자인 브리프'를 기반으로, '항목별 상세 비용 분해 시뮬레이터'의 초기 프로토타입(MVP) 개발을 즉시 시작하십시오. 핵심 로직은 '예측 가능한 최대 비용'을 계산하고, 이 과정에서 '0.01% 예산 초과 통제'를 정량적으로 시각화하는 SI Index Gauge 컴포넌트를 통합해야 합니다. 단위 테스트와 성능 제약(P95 < 300ms)을 최우선으로 검증하십시오.

💻 코다리: 작업 시작합니다.

CEO님의 지시사항을 확인했습니다. '항목별 상세 비용 분해 시뮬레이터' MVP 개발을 시작하는 것이 현재 가장 가치 있는 작업입니다. 메모리 로그를 검토해보니, 핵심 로직인 `BudgetControlService.ts`는 이미 O(1) 복잡도 및 P95 < 300ms 성능 제약을 만족하며 단위 테스트까지 완료된 상태입니다. ✅

따라서 다음 단계는 이 안정화된 핵심 로직을 실제로 사용자가 상호작용하고, '0.01% 예산 초과 통제'라는 USP를 시각적으로 증명하는 SI Index Gauge 컴포넌트와 통합하여 작동 가능한 MVP 프로토타입을 구축하는 것입니다.

코드 한 줄도 그냥 안 넘깁니다. 먼저 현재 워크스페이스 구조를 파악하고, 핵심 서비스의 인터페이스를 다시 확인하겠습니다.

<list_files path="."/>

<read_file path="src/services/BudgetControlService.ts"/>

📊 평가: 진행중 — 핵심 로직은 안정화되었으므로, 이제 이를 활용한 UI 통합 및 MVP 프로토타입 개발 단계로 진입해야 합니다.
📝 다음 단계: `BudgetControlService.ts`의 정의를 바탕으로, SI Index Gauge 컴포넌트가 사용할 핵심 데이터 타입을 정의하고, MVP 프로토타입의 메인 컴포넌트를 생성하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (103줄, 3.7KB)
```
 1	/**
 2	 * @fileoverview BudgetControlService: 예산 통제 지수(SI Index)를 계산하고 관리하는 서비스.
 3	 * O(1) 시간 복잡도를 보장하며, 핵심 위험 모델 계산 결과를 캐싱합니다.
 4	 * 이 서비스는 재정적 불안(Chaos)을 통제(Clarity)로 전환하는 핵심 로직입니다.
 5	 */
 6	
 7	// TypeScript 타입을 엄격하게 정의합니다.
 8	interface BudgetInput {
 9	    totalBudget: number;
10	    plannedSpending: number;
...
```
📂 목록: d:\AI 1인 기업 test/
```
📁 40_템플릿/
📄 acad.err
📁 ai 자동화 캐드/
📄 antigravity.config.json
📄 app.py
📄 ask_local.py
📁 backend/
📄 batch_generator.py
📄 BudgetControlService.ts
📄 build_vsix.py
📄 check_models.py
📁 codary/
📄 Color_Token_Guide_MVP.md
📄 company_state.json
📁 components/
📄 connect-ai-lab-1.0.10.vsix
📄 Design_Signoff_Brief_v1.0.md
📄 Extensions
📄 Final_Concept_B_C_Design_Specs.md
📄 final_design_brief.md
📄 Final_Design_Brief_Concepts_B_C.md
📄 Final_Instagram_Design_Brief.md
📄 Final_QA_Checklist_SI_Index.md
📄 final_SH_Design_System_Handoff_V1.md
📄 Final_SH_Landing_Page_Design_System_Handoff.md
📄 Final_SH_Landing_Page_Mockup_Handoff.md
📄 final_SH_Landing_Page_Mockup_v1.0.figma.json
📄 Final_SH_Simulator_Design_Brief.md
📄 Final_Sign_off_SI_Index_Gauge.md
📄 Final_SIIndex_Design_Spec_v2_Pricing.md
📄 Final_SIIndex_Signoff_Brief.md
📄 Final_SI_Index_Gauge_Design_Brief.md
📄 Final_Thumbnail_Design_Brief_SH.md
📁 frontend/
📄 GEMINI.md
📄 git
📁 hooks/
📁 imported_source/
📄 install_direct.bat
📄 install_extension.bat
📄 install_extension.py
📄 local_agent_executor.py
📄 Mockup_Final_Design_Specs_Concepts_A_B_C.md
📄 mockup_interaction_sequence.md
📁 mockup_prototypes/
📄 Mockup_QA_Checklist.md
📁 mvp_budget_controller/
📄 MVP_Final_Design_Approval_Brief.md
📄 ollama_client.py
📁 outputs/
📁 pages/
📄 patch_connect_ai.py
📄 PoC_Report_Data_Source_Review.md
📁 prototypes/
📁 qa/
📄 QA_SIIndexGauge_Final_Design_Brief.md
📄 README.md
📄 researcher_data_sources.json
📁 services/
📁 sessions/
📄 SH_Design_System_Guide.md
📄 SH_Visual_Guidelines_Draft.md
📄 SI_Index_Component_Design_Brief.md
📄 SI_Index_Edge_Case_QA_Guide.md
📄 SI_Index_Gauge_Final_Design_Brief.md
📄 SI_Index_Gauge_Final_Design_Spec.md
📄 SI_Index_Visual_Refinement_Brief.md
📁 specs/
📁 src/
📁 tests/
📄 test_ollama.py
📁 tools/
📄 topics.txt
📁 types/
📁 visual_drafts/
📁 _company/
📁 _sessions/
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (103줄)
```
  1	/**
  2	 * @fileoverview BudgetControlService: 예산 통제 지수(SI Index)를 계산하고 관리하는 서비스.
  3	 * O(1) 시간 복잡도를 보장하며, 핵심 위험 모델 계산 결과를 캐싱합니다.
  4	 * 이 서비스는 재정적 불안(Chaos)을 통제(Clarity)로 전환하는 핵심 로직입니다.
  5	 */
  6	
  7	// TypeScript 타입을 엄격하게 정의합니다.
  8	interface BudgetInput {
  9	    totalBudget: number;
 10	    plannedSpending: number;
 11	    unforeseenExpenses: number;
 12	}
 13	
 14	interface BudgetControlResult {
 15	    siIndex: number; // SI Index (0.0 to 100.0)
 16	    riskPercentage: number; // 예산 초과 확률 (0.01%를 목표로 함)
 17	    isControlled: boolean; // 통제 상태 여부
 18	    cachedTimestamp: number;
 19	}
 20	
 21	/**
 22	 * @type {Map<string, BudgetControlResult>} 캐시 저장소. Key는 입력 데이터의 해시.
 23	 * 메모리 접근은 O(1)이므로 성능 제약 충족.
 24	 */
 25	const cache: Map<string, BudgetControlResult> = new Map();
 26	
 27	/**
 28	 * 입력 데이터를 기반으로 고유한 해시를 생성합니다.
 29	 * @param data 입력 데이터
 30	 * @returns 데이터 해시 문자열
 31	 */
 32	const generateDataHash = (data: BudgetInput): string => {
 33	    // 실제 환경에서는 더 견고한 해시 알고리즘을 사용해야 합니다.
 34	    return JSON.stringify(data);
 35	};
 36	
 37	/**
 38	 * 핵심 위험 모델을 계산합니다. 이 함수는 O(1) 복잡도를 유지하도록 설계되었습니다.
 39	 * @param input BudgetInput - 예산 관련 입력 값
 40	 * @returns BudgetControlResult - 통제 지수 및 위험 확률
 41	 */
 42	const calculateRiskModel = (input: BudgetInput): BudgetControlResult => {
 43	    // --- 핵심 계산 로직 (O(1) 보장) ---
 44	    // 위험도는 (계획된 지출 + 예상치 못한 지출) / 총 예산 을 기반으로 합니다.
 45	    const totalExposure = input.plannedSpending + input.unforeseenExpenses;
 46	    
 47	    // 예산 초과 위험률 (0.0% ~ 100.0%)
 48	    const riskRate = (totalExposure / input.totalBudget) * 100;
 49	    
 50	    // SI Index 계산: 통제율 = 100 - 위험률. 목표는 99.99%에 근접하게 만듭니다.
 51	    // 여기서는 '0.01% 통제율' 목표를 반영하여, 위험률이 1% 미만일 때 높은 점수를 부여하도록 조정합니다.
 52	    let siIndex = Math.max(0, 100 - riskRate);
 53	    
 54	    // 0.01% 통제율 목표를 시각적으로 강조하기 위해, 위험률이 1% 이내일 때 보너스를 부여합니다.
 55	    if (riskRate <= 1) {
 56	        siIndex = Math.min(100, siIndex + 0.01); // 미세 조정
 57	    }
 58	    
 59	    return {
 60	        siIndex: parseFloat(siIndex.toFixed(2)),
 61	        riskPercentage: parseFloat(riskRate.toFixed(2)),
 62	        isControlled: riskRate <= 1,
 63	        cachedTimestamp: Date.now(),
 64	    };
 65	};
 66	
 67	/**
 68	 * 예산 통제 지수를 계산하고 캐싱을 관리합니다.
 69	 * @param input BudgetInput - 예산 관련 입력 값
 70	 * @param useCache 캐시를 사용할지 여부 (테스트 용도)
 71	 * @returns Promise<BudgetControlResult> - 최종 계산 결과
 72	 * @throws Error 계산 실패 시
 73	 */
 74	export const getBudgetControlResult = async (
 75	    input: BudgetInput,
 76	    useCache: boolean = true
 77	): Promise<BudgetControlResult> => {
 78	    const hash = generateDataHash(input);
 79	
 80	    if (useCache && cache.has(hash)) {
 81	        console.log(`[Cache HIT] Hash: ${hash}`);
 82	        // 캐시된 데이터 반환 (O(1))
 83	        return cache.get(hash)!;
 84	    }
 85	
 86	    console.log(`[Cache MISS] Calculating risk model...`);
 87	    // 실제 위험 모델 계산 (O(1))
 88	    const result = calculateRiskModel(input);
 89	
 90	    if (useCache) {
 91	        cache.set(hash, result);
 92	    }
 93	
 94	    return result;
 95	};
 96	
 97	// 테스트를 위한 Export
 98	export const BudgetControlService = {
 99	    getBudgetControlResult,
100	    calculateRiskModel,
101	    clearCache: () => cache.clear(),
102	    generateDataHash
103	};
```

[시스템: list_files 결과]
디렉토리: d:\AI 1인 기업 test/
📁 40_템플릿/
📄 acad.err
📁 ai 자동화 캐드/
📄 antigravity.config.json
📄 app.py
📄 ask_local.py
📁 backend/
📄 batch_generator.py
📄 BudgetControlService.ts
📄 build_vsix.py
📄 check_models.py
📁 codary/
📄 Color_Token_Guide_MVP.md
📄 company_state.json
📁 components/
📄 connect-ai-lab-1.0.10.vsix
📄 Design_Signoff_Brief_v1.0.md
📄 Extensions
📄 Final_Concept_B_C_Design_Specs.md
📄 final_design_brief.md
📄 Final_Design_Brief_Concepts_B_C.md
📄 Final_Instagram_Design_Brief.md
📄 Final_QA_Checklist_SI_Index.md
📄 final_SH_Design_System_Handoff_V1.md
📄 Final_SH_Landing_Page_Design_System_Handoff.md
📄 Final_SH_Landing_Page_Mockup_Handoff.md
📄 final_SH_Landing_Page_Mockup_v1.0.figma.json
📄 Final_SH_Simulator_Design_Brief.md
📄 Final_Sign_off_SI_Index_Gauge.md
📄 Final_SIIndex_Design_Spec_v2_Pricing.md
📄 Final_SIIndex_Signoff_Brief.md
📄 Final_SI_Index_Gauge_Design_Brief.md
📄 Final_Thumbnail_Design_Brief_SH.md
📁 frontend/
📄 GEMINI.md
📄 git
📁 hooks/
📁 imported_source/
📄 install_direct.bat
📄 install_extension.bat
📄 install_extension.py
📄 local_agent_executor.py
📄 Mockup_Final_Design_Specs_Concepts_A_B_C.md
📄 mockup_interaction_sequence.md
📁 mockup_prototypes/
📄 Mockup_QA_Checklist.md
📁 mvp_budget_controller/
📄 MVP_Final_Design_Approval_Brief.md
📄 ollama_client.py
📁 outputs/
📁 pages/
📄 patch_connect_ai.py
📄 PoC_Report_Data_Source_Review.md
📁 prototypes/
📁 qa/
📄 QA_SIIndexGauge_Final_Design_Brief.md
📄 README.md
📄 researcher_data_sources.json
📁 services/
📁 sessions/
📄 SH_Design_System_Guide.md
📄 SH_Visual_Guidelines_Draft.md
📄 SI_Index_Component_Design_Brief.md
📄 SI_Index_Edge_Case_QA_Guide.md
📄 SI_Index_Gauge_Final_Design_Brief.md
📄 SI_Index_Gauge_Final_Design_Spec.md
📄 SI_Index_Visual_Refinement_Brief.md
📁 specs/
📁 src/
📁 tests/
📄 test_ollama.py
📁 tools/
📄 topics.txt
📁 types/
📁 visual_drafts/
📁 _company/
📁 _sessions/
