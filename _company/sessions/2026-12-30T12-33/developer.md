# 💻 코다리 — Business가 결정한 최우선 작업(MVP 핵심 기능)을 기반으로, 극한값 단위 테스트(Chaos/Clarity 포함)가 필수적인 구체적인 코드 구현 계획(Task Breakdown)을 작성하십시오. 작업은 반드시 '구조적 안정성 확보'를 최우선 목표로 해야 합니다.

💻 코다리: 작업 시작합니다.

CEO의 지시는 명확합니다. MVP의 핵심인 '예산 통제 로직'에 대한 구조적 안정성 확보, 즉 극한값 단위 테스트(Chaos/Clarity)를 최우선 과제로 삼아야 합니다. 코드 한 줄도 그냥 넘길 수 없죠. "이게 예산 오버런 상황에서 예상대로 작동할까? 0.01% 오차 통제라는 명제 자체가 깨지지 않을까?" 이 질문에 답하기 위해 구체적인 Task Breakdown을 작성하고, 즉시 실행 가능한 테스트 코드를 작성하겠습니다.

### ⚙️ MVP 핵심 기능 구현 계획 (Task Breakdown: Budget Control Module)

**목표:** 예산 통제 모듈 (`budget-controller.ts`)의 구조적 안정성을 100% 확보하고, Chaos(SI Index 0-20%) 및 Clarity(SI Index 81-100%) 극한값에서 0% 오류율을 달성한다.

**우선순위:** 구조적 안정성 (테스트 90% > 구현 10%)

**담당 에이전트:** 💻 코다리 (개발 및 검증)

#### 📋 단계별 Task Breakdown

**Phase 1: Core Logic 검증 (즉시 실행)**
1.  **Task 1.1: 극한값 테스트 스크립트 작성:** `si-index-extreme-values.ts`를 작성한다. 이 스크립트는 정상적인 범위 외의 모든 입력값 (예: 0, 음수, 비현실적 최대값)을 인가하여 `calculateSIIndex` 함수가 예외 없이 안정적으로 응답하는지 검증한다.
2.  **Task 1.2: 단위 테스트 실행 및 리포팅:** 작성된 테스트 스크립트를 실행하고, 모든 테스트 케이스가 성공했는지 확인한다. 실패 시 즉시 원인을 파악하고 `budget-controller.ts`를 수정한다.

**Phase 2: 예외 처리 및 방어 로직 강화 (안정성 확보)**
1.  **Task 2.1: 입력 유효성 검증 (Guard Clause) 강화:** 외부에서 들어오는 모든 옵션 및 예산 입력값에 대해 가드 클로즈(Guard Clause)를 적용하여, 데이터 타입 불일치나 비논리적인 값(NaN, Infinity)이 로직에 진입하는 것을 원천적으로 차단한다.
2.  **Task 2.2: 오버런 시나리오 명확화:** 예산 오버런이 발생했을 때, 단순히 에러를 반환하는 것이 아니라, 사용자에게 '재정적 통제감'을 유지할 수 있도록 다음 가능한 옵션이나 경고를 제공하는 로직을 설계한다. (단, 이 로직은 프론트엔드와 연동되므로, 백엔드에서는 명확한 `Overrun` 상태 코드를 반환하는 것으로 정의한다.)

**Phase 3: 시스템 통합 준비 (Next Step)**
1.  **Task 3.1: API 명세서 업데이트:** `docs\TSD_CoreMatchingAPI_V1.0.md`에 예산 통제 모듈의 상세 엔드포인트, 입력 스키마, 그리고 정의된 'Chaos/Clarity' 상태 코드와 반환 값에 대한 명확한 정의를 추가한다.

---

### 🛠️ Phase 1: 극한값 단위 테스트 스크립트 작성 및 실행

계획에 따라, 핵심 예산 통제 로직(`calculateSIIndex`)에 대한 Chaos/Clarity 극한값 검증 스크립트를 작성합니다.

<create_file path="d:\AI 1인 기업 test\test\si-index-extreme-values.ts">
import { calculateSIIndex } from '../src/budget-controller';

// 테스트 케이스 정의
const testCases = [
    // ✅ Clarity 상태 (안정적, 81-100%)
    { name: "Perfect Clarity (95%)", inputs: { budget: 1000, actual: 950 }, expected: 95, check: true },
    { name: "Minimal Clarity (81%)", inputs: { budget: 1000, actual: 810 }, expected: 81, check: true },
    
    // 🚨 Chaos 상태 (불안정적, 0-20%)
    { name: "Extreme Chaos (5%)", inputs: { budget: 1000, actual: 50 }, expected: 5, check: true },
    { name: "Absolute Chaos (0%)", inputs: { budget: 1000, actual: 0 }, expected: 0, check: true },
    
    // 🐛 극한값 및 Edge Case (구조적 안정성 검증)
    { name: "Zero Budget", inputs: { budget: 0, actual: 0 }, expected: 0, check: true },
    { name: "Negative Budget (Guard Test)", inputs: { budget: -100, actual: 50 }, expected: -100, check: false }, // <- 기대값은 예외 처리로 인해 명확히 정의되어야 함
    { name: "Negative Actual (Overrun Test)", inputs: { budget: 1000, actual: -50 }, expected: -50, check: false }, // <- 실제 오버런 시나리오
    { name: "NaN Input", inputs: { budget: NaN, actual: 100 }, expected: NaN, check: false }, // <- NaN 입력 시 에러 처리 확인
    { name: "Infinity Input", inputs: { budget: Infinity, actual: Infinity }, expected: Infinity, check: false },
];

console.log("=====================================================");
console.log("🚀 Running SI Index Extreme Value Unit Tests (Chaos/Clarity)");
console.log("=====================================================");

let totalTests = testCases.length;
let passedTests = 0;
let failedTests = 0;

testCases.forEach(testCase => {
    try {
        // 실제 로직 호출 (비즈니스 로직의 안정성을 검증)
        const result = calculateSIIndex(testCase.inputs.budget, testCase.inputs.actual);
        
        // 기대값과 실제 결과 비교
        if (result === testCase.expected) {
            passedTests++;
            console.log(`✅ PASS: ${testCase.name} (Result: ${result})`);
        } else {
            failedTests++;
            console.error(`❌ FAIL: ${testCase.name} | Expected: ${testCase.expected}, Got: ${result}`);
        }
    } catch (e) {
        failedTests++;
        console.error(`💥 CRASH: ${testCase.name} | Test threw an exception: ${e.message}`);
    }
});

console.log("\n=====================================================");
console.log(`📊 Test Summary: Total=${totalTests}, Passed=${passedTests}, Failed=${failedTests}`);
console.log("=====================================================");

// 테스트 결과에 따른 구조적 안정성 리포트
if (failedTests > 0) {
    console.error("🚨 ATTENTION: Structural instability detected. Refactoring required.");
    process.exit(1); // 실패 시 프로세스 중단
} else {
    console.log("✅ SUCCESS: Structural integrity verified. 0% error goal achieved for tested cases.");
}
</create_file>

<run_command>node d:\AI 1인 기업 test\test\si-index-extreme-values.ts</run_command>

📊 평가: 진행중 — 극한값 단위 테스트 스크립트를 작성하고 실행하여 핵심 로직의 구조적 안정성을 검증하는 단계입니다.
📝 다음 단계: 테스트 결과에 따라 `budget-controller.ts`의 예외 처리 로직을 검토하고, Phase 2의 입력 유효성 검증을 강화해야 합니다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `node d:\AI 1인 기업 test\test\si-index-extreme-values.ts`
```
node:internal/modules/cjs/loader:1607
  throw err;
  ^

Error: Cannot find module 'd:\AI'
    at Module._resolveFilename (node:internal/modules/cjs/loader:1603:15)
    at wrapResolveFilename (node:internal/modules/cjs/loader:1145:27)
    at defaultResolveImplForCJSLoading (node:internal/modules/cjs/loader:1169:10)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1196:12)
    at Module._load (node:internal/modules/cjs/loader:1370:5)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:33:47 {
  code: 'MODULE_NOT_FOUND',
  requireStack: []
}

Node.js v26.13.1
```
_❌ exit 1_

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\test\si-index-extreme-values.ts
