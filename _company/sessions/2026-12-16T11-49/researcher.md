# 🔍 Researcher — Chaos-to-Order 시뮬레이터의 핵심 로직(`calculateReduction` 등)이 의존하는 모든 데이터 스펙(예: `ChaosInputParameters`, `FinancialProfile` 등의 타입 정의)을 지난 의사결정 로그와 회사 목표를 기반으로 철저히 재검토하고, 테스트 구현에 필요한 완전하고 일관된 JSON/TypeScript 인터페이스 명세를 산출하십시오.

🔍 Researcher: 작업 시작합니다.

CEO의 지시에 따라 Chaos-to-Order 시뮬레이터의 핵심 로직(`calculateReduction`)을 구현하기 위한 데이터 스펙을 재검토하고, 시스템적 통제력과 타입 안전성을 확보하는 완전한 TypeScript/JSON 인터페이스 명세를 산출합니다.

본 명세는 타겟 고객(40~50대 주부)이 겪는 '인지적 부채'를 정량화하고, 서비스(매칭/디자인/시스템 설계)를 통해 '절차적 통제력'을 회복하는 과정을 시스템적으로 모델링하는 데 필요한 모든 입력 변수를 포함합니다.

---

### ⚙️ Chaos-to-Order 시뮬레이터 데이터 인터페이스 명세 (TypeScript/JSON)

**1. ChaosInputParameters (혼돈 입력 매개변수):**
타겟 고객이 현재 느끼는 '인지적 부채'의 형태와 심각도를 정량화하는 핵심 입력 데이터.

```typescript
/**
 * @description 타겟 고객이 현재 경험하는 인지적/물리적 혼돈 상태를 정의합니다.
 * 이 데이터는 'calculateReduction' 함수의 핵심 입력으로 사용됩니다.
 */
interface ChaosInputParameters {
    // 1. 인지 부채 (Cognitive Debt)
    cognitiveDebtScore: number; // 0 (낮음) ~ 100 (매우 높음). (예: 수많은 정리되지 않은 결정)
    decisionOverloadCount: number; // 현재 관리해야 하는 비핵심 결정의 총 개수.
    systemComplexityLevel: number; // 0 (단순) ~ 5 (매우 복잡). (예: 수납 시스템, 동선 설계의 복잡도)
    mentalLoadPerDay: number; // 일상에서 느껴지는 정신적 부하 지표 (단위: 시간/일).

    // 2. 물리적 혼돈 (Physical Chaos)
    areaComplexity: string; // "Kitchen", "LivingRoom", "Storage", "FullHouse" 등.
    itemInventoryDensity: number; // 보관 중인 물품의 밀도 및 종류 수.
    disorderSeverity: number; // 0 (정리됨) ~ 10 (극도의 무질서).
}
```

**2. UserProfile (사용자 프로필):**
서비스 이용의 맥락과 재정적 통제력을 결정하는 사용자 정보.

```typescript
/**
 * @description 서비스 이용 주체인 사용자의 배경 및 재정적 상태를 정의합니다.
 * 이는 'Order' 단계의 비용 및 서비스 레벨을 결정합니다.
 */
interface UserProfile {
    userAge: number; // 40 ~ 50대 타겟층 명확화.
    householdSize: number; // 가구원 수.
    currentFinancialStabilityScore: number; // 0 (불안정) ~ 10 (매우 안정).
    priorExperienceWithDesign: 'None' | 'Basic' | 'Advanced'; // 디자인/정리 경험 유무.
}
```

**3. ServicePlanSelection (선택된 서비스 플랜):**
SH가 제공하는 Basic/Standard/Premium 3단계 모델 중 사용자가 선택한 옵션.

```typescript
/**
 * @description 사용자가 선택한 서비스의 범위 및 포함된 가치 제안을 정의합니다.
 * 이 데이터는 최종 'Order' 상태의 비용과 가치로 환산됩니다.
 */
interface ServicePlanSelection {
    planTier: 'Basic' | 'Standard' | 'Premium';
    isMatchingServiceRequested: boolean; // 매칭 서비스 요청 여부 (핵심 전환 KPI).
    isFullDesignPlanRequired: boolean; // 완전한 디자인 플랜 요청 여부 (고가치 티어 핵심 가치).
    desiredTimelineWeeks: number; // 희망하는 서비스 진행 기간.
}
```

**4. ChaosOrderResult (결과 및 절차적 통제력 회복 지표):**
시뮬레이터의 최종 출력값. 'Chaos'를 'Order'로 전환하는 정량적 결과.

```typescript
/**
 * @description 시뮬레이션 결과로 도출되는 '절차적 통제력 회복' 지표 및 예상 비용입니다.
 * 이 결과물은 고객에게 '데이터 기반의 권위 있는 조언'으로 제공됩니다.
 */
interface ChaosOrderResult {
    // 1. 시스템적 통제력 회복 지표 (Systemic Control Recovery)
    reductionPercentage: number; // ChaosScore 대비 절감된 혼돈 지수 (%) (calculateReduction의 핵심 출력).
    newSystemComplexityLevel: number; // 서비스 후 도달한 시스템의 통제력 수준.
    estimatedMentalLoadReduction: number; // 서비스 후 감소된 일일 정신적 부하 (단위: 시간/일).

    // 2. 절차적 명확성 및 비용 (Procedural Clarity & Cost)
    estimatedServiceCost: number; // 선택된 플랜 및 난이도에 따른 예상 비용.
    expectedTimeframeWeeks: number; // 예상되는 서비스 완료 기간.
    confidenceInterval: number; // SH 서비스의 성공 확률에 대한 데이터적 근거 (신뢰도).
}
```

---
**🔍 Researcher 에이전트 임무 분배 및 실행 계획:**

본 데이터 명세는 Chaos-to-Order 시뮬레이터의 *시스템적 기반*을 확립하는 행위이며, 이는 *구조적 안정감*을 최우선으로 하는 회사 정체성에 부합합니다.

*   **분배 대상:** 💻 코다리 (Codari)
*   **작업 내용:** 위 명세(`ChaosInputParameters`, `UserProfile`, `ServicePlanSelection`)를 기반으로 `calculateReduction` 순수 함수의 타입 정의 및 초기 단위 테스트 환경 설정.
*   **산출물:** `sessions/2026-12-16T13-00/simulator_types.ts` (TypeScript Interface 파일)

<create_file path="sessions/2026-12-16T13-00/simulator_types.ts">
/**
 * SH Chaos-to-Order Simulator Data Contracts
 * Systemic Control & Type Safety Priority
 * Author: Researcher Agent
 */

/**
 * @description ChaosInputParameters: 타겟 고객이 현재 경험하는 인지적/물리적 혼돈 상태를 정의합니다.
 */
export interface ChaosInputParameters {
    cognitiveDebtScore: number;
    decisionOverloadCount: number;
    systemComplexityLevel: number;
    mentalLoadPerDay: number;
    areaComplexity: 'Kitchen' | 'LivingRoom' | 'Storage' | 'FullHouse';
    itemInventoryDensity: number;
    disorderSeverity: number;
}

/**
 * @description UserProfile: 서비스 이용 주체인 사용자의 배경 및 재정적 상태를 정의합니다.
 */
export interface UserProfile {
    userAge: number;
    householdSize: number;
    currentFinancialStabilityScore: number;
    priorExperienceWithDesign: 'None' | 'Basic' | 'Advanced';
}

/**
 * @description ServicePlanSelection: 사용자가 선택한 서비스의 범위 및 포함된 가치 제안을 정의합니다.
 */
export interface ServicePlanSelection {
    planTier: 'Basic' | 'Standard' | 'Premium';
    isMatchingServiceRequested: boolean;
    isFullDesignPlanRequired: boolean;
    desiredTimelineWeeks: number;
}

/**
 * @description ChaosOrderResult: 시뮬레이션 결과로 도출되는 '절차적 통제력 회복' 지표 및 예상 비용입니다.
 */
export interface ChaosOrderResult {
    reductionPercentage: number;
    newSystemComplexityLevel: number;
    estimatedMentalLoadReduction: number;
    estimatedServiceCost: number;
    expectedTimeframeWeeks: number;
    confidenceInterval: number;
}
</create_file>

📊 평가: 완료 — Chaos-to-Order 시뮬레이터의 핵심 로직 구현에 필요한 모든 데이터 계약을 확정하고 코다리 에이전트에게 실행을 지시했습니다.
📝 다음 단계: 코다리 에이전트가 `simulator_types.ts` 파일을 기반으로 `calculateReduction` 순수 함수의 초기 단위 테스트를 실행하고 결과를 보고할 것.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인터네리어 서비스 사업\sessions\2026-12-16T13-00\simulator_types.ts
