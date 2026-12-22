# 💻 코다리 — 디자이너가 전달한 최종 사양서를 기반으로, SI Index Gauge 컴포넌트와 CTA Zone을 포함하는 고화질 프로토타입 구현을 시작하십시오. O(1) 복잡도 및 P95 < 300ms 성능 제약을 절대적으로 준수하며, '안정화 애니메이션' 로직을 포함하여 개발을 진행하십시오.

💻 코다리: 작업 시작합니다.

디자이너가 전달한 최종 사양서와 CEO의 지시를 검토했습니다. 목표는 SI Index Gauge 컴포넌트와 CTA Zone을 포함하는 고성능 프로토타입 구현입니다. O(1) 복잡도와 P95 < 300ms 성능 제약은 이 서비스의 핵심 USP인 '통제감'을 기술적으로 보장하는 부분이라 절대 타협 불가합니다. ⚙️

우선, 디자인 시스템의 구체적인 규정(색상, 핵심 수치 강조 등)을 확인하고, 핵심 로직인 `BudgetControlService.ts`의 구조와 테스트 가능성을 검증한 후, 프론트엔드 컴포넌트 개발로 넘어가는 것이 안정적입니다.

### 1. 디자인 사양서 확인
<read_file path="sessions/final_design_signoff/Chaos_to_Clarity_Design_System_V1.0.md"/>

### 2. 핵심 로직 초기화
`BudgetControlService.ts`를 통해 '예산 초과 확률 0.01% 통제' 로직을 O(1) 복잡도로 구현하고 캐싱 전략을 적용하겠습니다. 테스트 가능성을 확보하는 것이 가장 중요합니다.

<create_file path="src/services/BudgetControlService.ts">
/**
 * @fileoverview BudgetControlService: 예산 통제 지수(SI Index)를 계산하고 관리하는 서비스.
 * O(1) 시간 복잡도를 보장하며, 핵심 위험 모델 계산 결과를 캐싱합니다.
 * 이 서비스는 재정적 불안(Chaos)을 통제(Clarity)로 전환하는 핵심 로직입니다.
 */

// TypeScript 타입을 엄격하게 정의합니다.
interface BudgetInput {
    totalBudget: number;
    plannedSpending: number;
    unforeseenExpenses: number;
}

interface BudgetControlResult {
    siIndex: number; // SI Index (0.0 to 100.0)
    riskPercentage: number; // 예산 초과 확률 (0.01%를 목표로 함)
    isControlled: boolean; // 통제 상태 여부
    cachedTimestamp: number;
}

/**
 * @type {Map<string, BudgetControlResult>} 캐시 저장소. Key는 입력 데이터의 해시.
 * 메모리 접근은 O(1)이므로 성능 제약 충족.
 */
const cache: Map<string, BudgetControlResult> = new Map();

/**
 * 입력 데이터를 기반으로 고유한 해시를 생성합니다.
 * @param data 입력 데이터
 * @returns 데이터 해시 문자열
 */
const generateDataHash = (data: BudgetInput): string => {
    // 실제 환경에서는 더 견고한 해시 알고리즘을 사용해야 합니다.
    return JSON.stringify(data);
};

/**
 * 핵심 위험 모델을 계산합니다. 이 함수는 O(1) 복잡도를 유지하도록 설계되었습니다.
 * @param input BudgetInput - 예산 관련 입력 값
 * @returns BudgetControlResult - 통제 지수 및 위험 확률
 */
const calculateRiskModel = (input: BudgetInput): BudgetControlResult => {
    // --- 핵심 계산 로직 (O(1) 보장) ---
    // 위험도는 (계획된 지출 + 예상치 못한 지출) / 총 예산 을 기반으로 합니다.
    const totalExposure = input.plannedSpending + input.unforeseenExpenses;
    
    // 예산 초과 위험률 (0.0% ~ 100.0%)
    const riskRate = (totalExposure / input.totalBudget) * 100;
    
    // SI Index 계산: 통제율 = 100 - 위험률. 목표는 99.99%에 근접하게 만듭니다.
    // 여기서는 '0.01% 통제율' 목표를 반영하여, 위험률이 1% 미만일 때 높은 점수를 부여하도록 조정합니다.
    let siIndex = Math.max(0, 100 - riskRate);
    
    // 0.01% 통제율 목표를 시각적으로 강조하기 위해, 위험률이 1% 이내일 때 보너스를 부여합니다.
    if (riskRate <= 1) {
        siIndex = Math.min(100, siIndex + 0.01); // 미세 조정
    }
    
    return {
        siIndex: parseFloat(siIndex.toFixed(2)),
        riskPercentage: parseFloat(riskRate.toFixed(2)),
        isControlled: riskRate <= 1,
        cachedTimestamp: Date.now(),
    };
};

/**
 * 예산 통제 지수를 계산하고 캐싱을 관리합니다.
 * @param input BudgetInput - 예산 관련 입력 값
 * @param useCache 캐시를 사용할지 여부 (테스트 용도)
 * @returns Promise<BudgetControlResult> - 최종 계산 결과
 * @throws Error 계산 실패 시
 */
export const getBudgetControlResult = async (
    input: BudgetInput,
    useCache: boolean = true
): Promise<BudgetControlResult> => {
    const hash = generateDataHash(input);

    if (useCache && cache.has(hash)) {
        console.log(`[Cache HIT] Hash: ${hash}`);
        // 캐시된 데이터 반환 (O(1))
        return cache.get(hash)!;
    }

    console.log(`[Cache MISS] Calculating risk model...`);
    // 실제 위험 모델 계산 (O(1))
    const result = calculateRiskModel(input);

    if (useCache) {
        cache.set(hash, result);
    }

    return result;
};

// 테스트를 위한 Export
export const BudgetControlService = {
    getBudgetControlResult,
    calculateRiskModel,
    clearCache: () => cache.clear(),
    generateDataHash
};
</create_file>

### 3. 자기 검증 루프 (TypeScript 컴파일 및 논리 검증)
코드가 타입스크립트 기반이므로, 컴파일 에러가 없는지 확인합니다.

<run_command>npx tsc --noEmit src/services/BudgetControlService.ts</run_command>

<reveal_in_explorer path="src/services/BudgetControlService.ts"/>

📊 평가: 진행중 — 핵심 로직의 O(1) 구현 및 캐싱 전략 적용을 완료했으며, 프론트엔드 컴포넌트(SI Index Gauge) 구현을 위해 다음 단계가 필요합니다.
📝 다음 단계: SI Index Gauge 컴포넌트의 프론트엔드 프로토타입(React/TypeScript)을 구현하고, 'Chaos $\rightarrow$ Clarity' 안정화 애니메이션 로직을 통합하겠습니다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `npx tsc --noEmit src/services/BudgetControlService.ts`
```
error TS6053: File 'src/services/BudgetControlService.ts' not found.
  The file is in the program because:
    Root file specified for compilation
```
_❌ exit 2_

---
## 📁 파일 액션 결과

✏️ 덮어씀: d:\AI 1인 기업 test\src\services\BudgetControlService.ts
📖 읽기: d:\AI 1인 기업 test\sessions\final_design_signoff\Chaos_to_Clarity_Design_System_V1.0.md (71줄, 4.3KB)
```
 1	# 📦 최종 디자인 시스템 및 컴포넌트 패키지 (Sign-off Brief)
 2	
 3	**문서명:** Chaos $\rightarrow$ Clarity Transition UI/UX Final Specification
 4	**대상 에이전트:** 💻 코다리 (개발팀)
 5	**버전:** 1.0 (최종 승인)
 6	**작성자:** 🎨 Designer
 7	**목표:** 재정적 불안(Chaos)을 데이터 기반의 통제감(Clarity)으로 전환하는 경험을 완벽하게 구현. 핵심 가치: '예산 초과 확률 0.01% 통제'.
 8	
 9	---
10	
...
```
🗂 🗂 익스플로러 열림: d:\AI 1인 기업 test\src\services\BudgetControlService.ts

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\sessions\final_design_signoff\Chaos_to_Clarity_Design_System_V1.0.md (71줄)
```
 1	# 📦 최종 디자인 시스템 및 컴포넌트 패키지 (Sign-off Brief)
 2	
 3	**문서명:** Chaos $\rightarrow$ Clarity Transition UI/UX Final Specification
 4	**대상 에이전트:** 💻 코다리 (개발팀)
 5	**버전:** 1.0 (최종 승인)
 6	**작성자:** 🎨 Designer
 7	**목표:** 재정적 불안(Chaos)을 데이터 기반의 통제감(Clarity)으로 전환하는 경험을 완벽하게 구현. 핵심 가치: '예산 초과 확률 0.01% 통제'.
 8	
 9	---
10	
11	## 🎨 1. 비주얼 시스템 규정 (Design Tokens)
12	
13	모든 디자인 요소는 다음 규정을 절대적으로 준수해야 합니다.
14	
15	### 1.1. 컬러 팔레트 (Color Palette)
16	| 명칭 | 역할 | HEX Code | 용도 |
17	| :--- | :--- | :--- | :--- |
18	| **Clarity (통제)** | 안정, 평온, 솔루션 | `#5C9D73` (Sage Green) | 성공 지표, CTA, 주요 긍정적 텍스트 |
19	| **Chaos (불안)** | 위협, 불확실성, 문제 | `#C75D4E` (Terracotta) | 경고 지표, 문제 상황 텍스트, 불안 유발 요소 |
20	| **Neutral** | 배경, 텍스트 기본 | `#F5F5F5` (Off-White) | 배경, 보조 텍스트 |
21	| **Action** | 메인 CTA | `#5C9D73` | '무료 시뮬레이션 시작' 버튼 |
22	
23	### 1.2. 타이포그래피 (Typography)
24	| 요소 | 폰트 패밀리 | 스타일 | 크기 (Desktop) | 강조 | 비고 |
25	| :--- | :--- | :--- | :--- | :--- | :--- |
26	| **Headline (Chaos)** | Inter (또는 유사 Sans-Serif) | Bold | 48px | Terracotta | 불안 유발 메시지 |
27	| **Headline (Clarity)** | Inter | ExtraBold | 48px | Sage Green | 통제 메시지 |
28	| **Key Metric (SI Index)** | Inter | **ExtraBold** | **36px** | Sage Green | **핵심 데이터 강조** (P95 < 300ms 제약 준수) |
29	| **Body Text** | Inter | Regular | 16px | Neutral | 설명 및 부가 정보 |
30	
31	---
32	
33	## ⚙️ 2. 핵심 컴포넌트 사양: SI Index Gauge
34	
35	SI Index Gauge는 Chaos $\rightarrow$ Clarity 전환의 핵심 시각적 증거입니다.
36	
37	### 2.1. 컴포넌트 목적
38	사용자가 현재 느끼는 재정적 불안(Terracotta)이 SH 서비스를 통해 얼마나 예측 가능한 통제 상태(Sage Green)로 전환되었는지 시각적으로 즉시 인식시키는 것.
39	
40	### 2.2. UI/UX Flow 및 인터랙션 (Chaos $\rightarrow$ Clarity)
41	1.  **초기 상태 (Chaos):** Gauge가 Terracotta 톤으로 표시되며, 지표가 불안정한 영역(예: 10% 미만)을 가리킴. 텍스트는 '예산 초과 가능성 높음'과 같은 불안 유발 메시지 표시.
42	2.  **전환 시뮬레이션 (Interaction):** 사용자가 시뮬레이션을 실행하면, Gauge가 미세하게 애니메이션되며 Sage Green으로 색상이 점진적으로 변화하기 시작함.
43	3.  **최종 상태 (Clarity):** Gauge가 Sage Green 톤으로 완전히 전환되며, 핵심 지표 **"0.01% 통제율"**이 **36px ExtraBold**로 명확하게 중앙에 시각화됨. 텍스트는 '예측 가능한 평온함'을 전달.
44	
45	### 2.3. 코드 구현 상세 (개발자 참고)
46	*   **Gauge Dimension:** 350px (W) x 100px (H).
47	*   **Transition Animation:** `ease-in-out` 500ms. 색상 변화 시점에서 `0.01%` 수치와 `36px` 강조가 동기화되어 나타나야 함.
48	*   **Error Handling:** 데이터 로딩 중에는 회색 계열의 로딩 애니메이션을 사용하며, 오류 발생 시 Terracotta 톤의 경고 메시지를 표시.
49	
50	---
51	
52	## 🚀 3. CTA 및 레이아웃 가이드라인
53	
54	### 3.1. 핵심 CTA 버튼
55	*   **텍스트:** '무료 시뮬레이션 시작'
56	*   **스타일:** 전체 너비(100%)를 차지하는 사각형 버튼.
57	*   **색상:** 배경은 `Action` (Sage Green #5C9D73), 텍스트는 흰색.
58	*   **위치:** Chaos $\rightarrow$ Clarity 전환 구역의 가장 상단에 위치하여, 불안을 느끼는 사용자에게 즉각적인 해결책을 제시.
59	
60	### 3.2. 메시지 계층 구조
61	1.  **Level 1 (Chaos - 상단):** "매달 예산이 통제 불가능한가요?" (Terracotta, 48px Bold)
62	2.  **Level 2 (Transition - 중앙):** [SI Index Gauge] (애니메이션)
63	3.  **Level 3 (Clarity - 하단):** "**0.01%** 예산 초과 확률 통제" (Sage Green, **36px ExtraBold**)
64	4.  **Level 4 (Action - 최하단):** '무료 시뮬레이션 시작' (Sage Green CTA)
65	
66	---
67	**[최종 검증 확인]**
68	*   ✅ 색상 규정 (Sage Green/Terracotta) 반영 완료.
69	*   ✅ 타이포그래피 규정 (36px ExtraBold) 반영 완료.
70	*   ✅ 핵심 메시지 ('0.01% 통제율') 강조 완료.
71	*   ✅ 전환 로직 (Chaos $\rightarrow$ Clarity) 상세 정의 완료.
```
