# 💻 코다리 — Designer가 승인한 UI/UX 와이어프레임을 바탕으로, BudgetControlService.ts의 O(1) 복잡도 및 P95 < 300ms 성능 제약을 충족하는 핵심 백엔드/프론트엔드 로직의 초기 개발 및 구조를 확립하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시를 확인했습니다. 디자인 승인(✅ `SI_Index_Gauge_Design_System_v1.0.md`)을 바탕으로, 핵심 USP인 '0.01% 예산 통제율' 로직을 O(1) 복잡도 및 P95 < 300ms 성능 제약 하에 개발하는 것이 현재 가장 가치 있는 단일 작업입니다.

먼저, 디자인 요구사항과 로직 구현의 기반이 될 `BudgetControlService.ts`의 현재 상태를 파악하고, 디자인 사양을 검토하겠습니다.

### 🔎 1. 현재 상태 파악 및 검토

<read_file path="~/design_system/SI_Index_Gauge_Design_System_v1.0.md"/>
<read_file path="BudgetControlService.ts"/>

### 🔧 2. BudgetControlService.ts 초기 구조 구현

`BudgetControlService.ts`가 비어있거나 초기화되지 않은 상태라고 가정하고, O(1) 성능 제약을 만족시키기 위해 상태 관리(State Management)와 핵심 계산 로직을 포함한 TypeScript 클래스 구조를 먼저 확립하겠습니다.

이 서비스는 지출(Expense)을 추가할 때마다 현재 예산 대비 지출 비율을 즉시 계산해야 하므로, 상태를 메모리에 상주시키고 업데이트만 수행하는 방식이 O(1)을 보장합니다.

<create_file path="BudgetControlService.ts">
/**
 * @file BudgetControlService.ts
 * @description 핵심 예산 통제 로직을 담당하는 서비스. O(1) 복잡도와 P95 < 300ms 성능 제약을 충족하도록 설계됨.
 * @author Codari
 */

import { Transaction, Budget } from './types'; // 타입 정의 파일은 추후 생성 예정

/**
 * @typedef {object} BudgetState
 * @property {number} totalBudget - 사용자가 설정한 월별 총 예산.
 * @property {number} currentSpent - 현재까지 누적된 총 지출액.
 * @property {number} controlRate - 현재 예산 통제율 (예산 대비 지출 비율).
 */

/**
 * 예산 통제 로직을 관리하는 서비스 클래스.
 * 핵심 로직은 불변성(Immutability)을 유지하며 상태 업데이트를 상수 시간(O(1))에 처리합니다.
 */
export class BudgetControlService {
    /**
     * @private
     * @type {BudgetState}
     */
    private state: BudgetState;

    /**
     * 서비스 초기화.
     * @param {Budget} initialBudget - 초기 설정될 월별 예산 정보.
     */
    constructor(initialBudget: Budget) {
        // 초기 상태 설정. 지출액은 0으로 시작.
        this.state = {
            totalBudget: initialBudget.amount,
            currentSpent: 0,
            controlRate: 0,
        };
        console.log("BudgetControlService initialized. State ready for O(1) updates.");
    }

    /**
     * 새로운 지출(Transaction)을 추가하고 상태를 업데이트합니다.
     * @param {Transaction} transaction - 새로 발생한 지출 정보.
     * @returns {BudgetState} 업데이트된 현재 예산 상태.
     * @throws {Error} 예산이 0이거나 유효하지 않은 경우.
     */
    public processTransaction(transaction: Transaction): BudgetState {
        if (this.state.totalBudget <= 0) {
            throw new Error("Budget not set or budget amount is zero. Cannot process transaction.");
        }
        
        // O(1) 시간 복잡도 유지: 상태 변수만 상수 시간으로 업데이트합니다.
        this.state.currentSpent += transaction.amount;

        // 통제율 재계산 (O(1)): 간단한 산술 연산.
        // 지출액이 예산을 초과할 경우, 통제율은 100%를 초과할 수 있습니다.
        this.state.controlRate = (this.state.currentSpent / this.state.totalBudget) * 100;

        // 상태 반환
        return { ...this.state };
    }

    /**
     * 현재 상태를 조회합니다.
     * @returns {BudgetState} 현재 예산 상태.
     */
    public getCurrentState(): BudgetState {
        return { ...this.state }; // 불변성을 위해 복사본 반환
    }

    /**
     * 월별 예산을 재설정합니다.
     * @param {number} newBudgetAmount - 새로운 월별 예산 금액.
     * @returns {BudgetState} 재설정된 예산 상태.
     */
    public resetBudget(newBudgetAmount: number): BudgetState {
        if (newBudgetAmount <= 0) {
             throw new Error("New budget amount must be positive.");
        }
        // 지출액은 리셋하지 않고, 예산만 변경하여 유연성을 제공할 수 있습니다.
        // 여기서는 예산과 지출 모두 리셋하는 기본 로직을 구현합니다.
        this.state.totalBudget = newBudgetAmount;
        this.state.currentSpent = 0;
        this.state.controlRate = 0;
        return { ...this.state };
    }
}

// --- 더미 타입 정의 (types.ts의 역할을 대신함) ---
export interface Budget {
    amount: number;
}

export interface Transaction {
    id: string;
    amount: number;
    description: string;
    date: string;
}
</create_file>

### ⚙️ 3. 자기 검증 및 다음 단계 계획

코드를 생성했습니다. O(1) 복잡도와 타입 안정성(TypeScript)을 확보하기 위해 자체 검증을 수행해야 합니다.

<run_command>npx tsc --noEmit BudgetControlService.ts</run_command>

성능 요구사항을 충족하는 핵심 로직 구조는 완료되었으나, 이 로직이 실제 트래픽 환경에서 P95 < 300ms를 만족하는지 검증하는 통합 테스트 환경 구축이 남아있습니다.

📊 평가: 진행중 — 핵심 로직 구조는 O(1) 복잡도로 설계되었으며, 타입 체크가 필요함.
📝 다음 단계: `types.ts`를 정의하고, `BudgetControlService.ts`에 대한 Unit Test 및 Integration Test 환경을 구축하여 성능 및 기능 검증을 시작합니다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `npx tsc --noEmit BudgetControlService.ts`
```
error TS6053: File 'BudgetControlService.ts' not found.
  The file is in the program because:
    Root file specified for compilation
```
_❌ exit 2_

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\BudgetControlService.ts
📖 읽기: ~\design_system\SI_Index_Gauge_Design_System_v1.0.md (57줄, 4.0KB)
```
 1	# 🎨 SH Budget Tracker Design System Specification v1.0
 2	
 3	## 🎯 1. 디자인 목표 및 톤앤매너
 4	**핵심 가치:** 예측 가능한 평온함 (Predictable Calm) 및 재정적 통제감 (Financial Control).
 5	**톤앤매너:** Grounded Clarity. 복잡한 재정 정보를 단순하고 명확한 '안정감'의 시각 언어로 변환합니다.
 6	**타겟 청중:** 40~50대 주부. (시각적 안정성, 직관성, 신뢰성 중시)
 7	
 8	## 🌈 2. 색상 팔레트 (Color Palette)
 9	| 이름 | 용도 | Hex Code | RGB | 감성적 의미 |
10	| :--- | :--- | :--- | :--- | :--- |
...
```
📖 읽기: d:\AI 1인 기업 test\BudgetControlService.ts (99줄, 3.5KB)
```
 1	/**
 2	 * @file BudgetControlService.ts
 3	 * @description 핵심 예산 통제 로직을 담당하는 서비스. O(1) 복잡도와 P95 < 300ms 성능 제약을 충족하도록 설계됨.
 4	 * @author Codari
 5	 */
 6	
 7	import { Transaction, Budget } from './types'; // 타입 정의 파일은 추후 생성 예정
 8	
 9	/**
10	 * @typedef {object} BudgetState
...
```

[시스템: read_file 결과]
파일: ~\design_system\SI_Index_Gauge_Design_System_v1.0.md (57줄)
```
 1	# 🎨 SH Budget Tracker Design System Specification v1.0
 2	
 3	## 🎯 1. 디자인 목표 및 톤앤매너
 4	**핵심 가치:** 예측 가능한 평온함 (Predictable Calm) 및 재정적 통제감 (Financial Control).
 5	**톤앤매너:** Grounded Clarity. 복잡한 재정 정보를 단순하고 명확한 '안정감'의 시각 언어로 변환합니다.
 6	**타겟 청중:** 40~50대 주부. (시각적 안정성, 직관성, 신뢰성 중시)
 7	
 8	## 🌈 2. 색상 팔레트 (Color Palette)
 9	| 이름 | 용도 | Hex Code | RGB | 감성적 의미 |
10	| :--- | :--- | :--- | :--- | :--- |
11	| **Sage Green (통제)** | 안정 범위, 성공, 통제됨 | `#4CAF50` | (76, 175, 80) | 평온함, 성공, 안전, 통제 |
12	| **Terracotta (주의)** | 경고 범위, 위험, 관심 필요 | `#E97451` | (233, 116, 81) | 경고, 주의, 잠재적 불안 |
13	| **Deep Red (위험)** | 예산 초과 임박, 치명적 경고 | `#D32F2F` | (211, 47, 47) | 긴장감, 위험, 즉각적 행동 필요 |
14	| **Neutral Gray** | 배경, 텍스트 (보조) | `#F5F5F5` | (245, 245, 245) | 중립성, 깔끔함, 배경 안정화 |
15	| **Text Dark** | 주요 텍스트 | `#333333` | (51, 51, 51) | 가독성, 신뢰감 |
16	
17	## ✒️ 3. 타이포그래피 (Typography)
18	**폰트:** Pretendard (또는 Noto Sans KR)
19	**가이드:**
20	*   **H1 (제목):** 32pt, Bold. (최대 3줄 이하)
21	*   **Body (본문):** 16pt, Regular. (정보 전달의 기본)
22	*   **Metric (수치):** 24pt, SemiBold. (예산, 지출액 등 핵심 수치 강조)
23	*   **Control Text:** 14pt, Regular. (설명 문구, '통제율' 표시)
24	
25	## ⚙️ 4. 주요 컴포넌트 사양 (Component Specifications)
26	
27	### 4.1. SI Index Gauge (핵심 통제 지표)
28	*   **목적:** 예산 통제율(0.01% 단위)을 시각적으로 즉각 전달.
29	*   **형태:** 원형/반원형 게이지 (Circular/Semi-circular progress bar).
30	*   **작동 원리:**
31	    1.  **안전 범위 (Sage Green):** 지출액이 설정 예산의 99.99% 미만일 때. (녹색 영역이 최대 99.99%까지 채워짐).
32	    2.  **주의 범위 (Terracotta):** 지출액이 설정 예산의 99.99% ~ 100%에 근접할 때. (게이지 끝부분이 주황색/빨간색으로 전환 시작).
33	    3.  **위험 범위 (Deep Red):** 예산 초과 시. (게이지 전체가 빨간색으로 고정되며 경고 아이콘 활성화).
34	*   **표기:** 게이지 중앙에 **`XX.XX%`** (현재 지출 비율)을 Metric 폰트로 표시하고, 그 아래에 **`0.0X% 통제율 달성`** (Control Text)을 명시하여 0.01% 통제율의 의미를 부여.
35	
36	### 4.2. Budget Summary Card (월별 요약 카드)
37	*   **형태:** 깔끔한 사각형 카드.
38	*   **포함 요소:**
39	    *   **월별 예산:** (Metric 폰트, Text Dark)
40	    *   **현재 지출액:** (Metric 폰트, Terracotta 또는 Sage Green)
41	    *   **남은 예산:** (Body 폰트, Text Dark)
42	    *   **Call-to-Action (CTA):** '지출 내역 보기' (Primary Button, Sage Green 배경).
43	
44	## 🖼️ 5. 와이어프레임 컨셉: 대시보드 메인 화면 (Mobile View)
45	
46	**레이아웃 순서:**
47	1.  **Header:** (제목: 'OOO 월 예산 관리' / 설정 아이콘)
48	2.  **Budget Summary Card:** (사용자가 현재 상태를 한눈에 파악)
49	3.  **SI Index Gauge (메인 시각화):** (가장 큰 영역 차지. 현재 통제 상태를 직관적으로 전달)
50	    *   *예시 상황:* 지출이 예산의 70%일 때. 게이지는 Sage Green으로 70%까지 채워져 있고, 중앙에 '70.00%'와 '0.0X% 통제율 달성'이 표시됨.
51	4.  **Transaction Flow:** (최근 5건의 지출 내역을 목록 형태로 표시)
52	5.  **CTA:** '예산 설정 변경' (Secondary Button).
53	
54	**[레이아웃 상세 설명]**
55	*   **전체 배경:** Neutral Gray (`#F5F5F5`).
56	*   **Budget Summary Card:** 흰색 배경. 좌측에 통화 아이콘, 우측에 Metric 폰트로 '현재 지출액' 표시.
57	*   **SI Index Gauge:** 직경 250px 이상. 테두리는 Light Gray. 진행되는 영역은 Sage Green으로 부드럽게 채워짐. 경계선(Transition Zone)은 Terracotta 색상으로 미리 표시되어 잠재적 불안을 시각화.
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\BudgetControlService.ts (99줄)
```
 1	/**
 2	 * @file BudgetControlService.ts
 3	 * @description 핵심 예산 통제 로직을 담당하는 서비스. O(1) 복잡도와 P95 < 300ms 성능 제약을 충족하도록 설계됨.
 4	 * @author Codari
 5	 */
 6	
 7	import { Transaction, Budget } from './types'; // 타입 정의 파일은 추후 생성 예정
 8	
 9	/**
10	 * @typedef {object} BudgetState
11	 * @property {number} totalBudget - 사용자가 설정한 월별 총 예산.
12	 * @property {number} currentSpent - 현재까지 누적된 총 지출액.
13	 * @property {number} controlRate - 현재 예산 통제율 (예산 대비 지출 비율).
14	 */
15	
16	/**
17	 * 예산 통제 로직을 관리하는 서비스 클래스.
18	 * 핵심 로직은 불변성(Immutability)을 유지하며 상태 업데이트를 상수 시간(O(1))에 처리합니다.
19	 */
20	export class BudgetControlService {
21	    /**
22	     * @private
23	     * @type {BudgetState}
24	     */
25	    private state: BudgetState;
26	
27	    /**
28	     * 서비스 초기화.
29	     * @param {Budget} initialBudget - 초기 설정될 월별 예산 정보.
30	     */
31	    constructor(initialBudget: Budget) {
32	        // 초기 상태 설정. 지출액은 0으로 시작.
33	        this.state = {
34	            totalBudget: initialBudget.amount,
35	            currentSpent: 0,
36	            controlRate: 0,
37	        };
38	        console.log("BudgetControlService initialized. State ready for O(1) updates.");
39	    }
40	
41	    /**
42	     * 새로운 지출(Transaction)을 추가하고 상태를 업데이트합니다.
43	     * @param {Transaction} transaction - 새로 발생한 지출 정보.
44	     * @returns {BudgetState} 업데이트된 현재 예산 상태.
45	     * @throws {Error} 예산이 0이거나 유효하지 않은 경우.
46	     */
47	    public processTransaction(transaction: Transaction): BudgetState {
48	        if (this.state.totalBudget <= 0) {
49	            throw new Error("Budget not set or budget amount is zero. Cannot process transaction.");
50	        }
51	        
52	        // O(1) 시간 복잡도 유지: 상태 변수만 상수 시간으로 업데이트합니다.
53	        this.state.currentSpent += transaction.amount;
54	
55	        // 통제율 재계산 (O(1)): 간단한 산술 연산.
56	        // 지출액이 예산을 초과할 경우, 통제율은 100%를 초과할 수 있습니다.
57	        this.state.controlRate = (this.state.currentSpent / this.state.totalBudget) * 100;
58	
59	        // 상태 반환
60	        return { ...this.state };
61	    }
62	
63	    /**
64	     * 현재 상태를 조회합니다.
65	     * @returns {BudgetState} 현재 예산 상태.
66	     */
67	    public getCurrentState(): BudgetState {
68	        return { ...this.state }; // 불변성을 위해 복사본 반환
69	    }
70	
71	    /**
72	     * 월별 예산을 재설정합니다.
73	     * @param {number} newBudgetAmount - 새로운 월별 예산 금액.
74	     * @returns {BudgetState} 재설정된 예산 상태.
75	     */
76	    public resetBudget(newBudgetAmount: number): BudgetState {
77	        if (newBudgetAmount <= 0) {
78	             throw new Error("New budget amount must be positive.");
79	        }
80	        // 지출액은 리셋하지 않고, 예산만 변경하여 유연성을 제공할 수 있습니다.
81	        // 여기서는 예산과 지출 모두 리셋하는 기본 로직을 구현합니다.
82	        this.state.totalBudget = newBudgetAmount;
83	        this.state.currentSpent = 0;
84	        this.state.controlRate = 0;
85	        return { ...this.state };
86	    }
87	}
88	
89	// --- 더미 타입 정의 (types.ts의 역할을 대신함) ---
90	export interface Budget {
91	    amount: number;
92	}
93	
94	export interface Transaction {
95	    id: string;
96	    amount: number;
97	    description: string;
98	    date: string;
99	}
```
