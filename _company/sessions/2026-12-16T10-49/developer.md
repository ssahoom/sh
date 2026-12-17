# 💻 코다리 — 최종 확정된 디자인 시스템(Sage Green/Deep Charcoal Gray)과 'Chaos-to-Order 프로세스 시뮬레이터' 요구사항을 기반으로 MVP의 다음 기능 구현 단계(Next.js/TypeScript)를 정의하고, 컴포넌트 간 인터랙션 및 데이터 흐름을 포함한 상세 개발 계획을 수립하십시오.

💻 코다리: 작업 시작합니다.

지시 사항을 검토했습니다. 최종 확정된 디자인 시스템과 'Chaos-to-Order 프로세스 시뮬레이터' 요구사항을 기반으로 다음 MVP 단계를 정의하고 개발 계획을 수립해야 합니다.

이전에 `MatchingCard.tsx` 컴포넌트를 구현하여 시스템의 *결과* 시각화를 완료했습니다. 이제 시스템이 작동하려면 *입력*과 *절차적 계산* 로직이 필요합니다. 따라서 가장 가치 있고 시급한 단일 작업은 **Chaos-to-Order 시뮬레이터의 핵심 입력 인터페이스 및 순수 계산 로직을 설계하고 구현하는 것**입니다. 이 단계가 없으면 `MatchingCard`는 데이터를 표시할 수 없는 정적인 모형에 불과합니다.

이 작업은 핵심 엔지니어링 로직이므로, 저(코다리)가 전담하여 타입 안정성을 최우선으로 확보하며 진행하겠습니다.

### ⚙️ 상세 개발 계획: Chaos-to-Order 시뮬레이터 로직 구현

**1. 목표:** Chaos-to-Order 시뮬레이터의 핵심 로직(`calculateReduction`)을 TypeScript로 구현하고, 이 로직을 호출할 UI 컴포넌트의 데이터 흐름을 확립한다.
**2. 원칙:**
    *   **SRP (단일 책임 원칙):** 시뮬레이션 로직은 순수 함수(Pure Function)로 분리되어야 하며, UI 로직과 완전히 격리된다.
    *   **Type Safety:** 모든 입력 및 출력 데이터는 엄격한 TypeScript 인터페이스로 정의한다.
    *   **Systemic Control:** 입력 파라미터는 감성적인 질문이 아닌, '시스템적 비효율'을 측정하는 절차적 명사(예: '현재 불확실성 점수', '목표 통제 수준')로 정의한다.

**3. 아키텍처 및 데이터 흐름 (Flow Diagram):**

`[Input UI Component] (사용자 조작) -> [State Management] (Chaos Parameters) -> [Core Logic Service] (Pure Function) -> [Result Data] (Debt Reduction Estimate) -> [MatchingCard Component] (시각화)`

**4. 구현 상세 (Next.js/TypeScript):**

#### A. 데이터 모델 정의 (d:\SH 부분인테리어 서비스 사업\src\types\index.ts)
Chaos 상태를 정의하는 인터페이스를 추가하고, 시뮬레이션 결과에 필요한 인터페이스를 정의합니다.

#### B. 코어 로직 서비스 구현 (d:\SH 부분인테리어 서비스 사업\src\services\simulator.ts)
복잡한 계산 로직을 캡슐화하는 서비스 파일을 생성합니다. 이 함수는 오직 입력 파라미터를 받아 결과(예: 감축 예상치)를 반환하는 순수 함수여야 합니다.

#### C. 입력 UI 컴포넌트 설계 (d:\SH 부분인테리어 서비스 사업\src\components\SimulatorInput.tsx)
사용자가 Chaos 상태를 입력할 수 있는 초기 컴포넌트(예: 슬라이더 또는 드롭다운)의 스켈레톤을 작성합니다.

---

### 💻 코딩 실행: 초기 타입 정의 및 서비스 스켈레톤 구현

우선, 기존 타입 정의 파일에 시뮬레이터 관련 타입을 추가하고, 코어 로직을 담을 서비스를 준비하겠습니다.

#### 1. `d:\SH 부분인테리어 서비스 사업\src\types\index.ts` 수정 (타입 확장)

```typescript
// d:\SH 부분인테리어 서비스 사업\src\types\index.ts

/**
 * @description 시스템적 비효율을 측정하는 Chaos 상태 입력 파라미터
 * '시스템적 통제력 회복' 목표를 위해 절차적 명사로 구성됨.
 */
export interface ChaosInputParameters {
    // 현재 상태의 불확실성 수준 (0:완벽 통제 -> 100:완전 혼돈)
    currentUncertaintyScore: number;
    // 달성하고자 하는 목표의 명확성 수준 (0:모호 -> 100:절차적 명확)
    targetClarityScore: number;
    // 현재 시스템의 비효율성 정도 (0:최적 -> 100:극도의 비효율)
    currentInefficiencyLevel: number;
    // 요구되는 통제력 회복의 강도 (1~5단계)
    requiredControlIntensity: 1 | 2 | 3 | 4 | 5;
}

/**
 * @description 시뮬레이션이 산출하는 결과 데이터 모델
 */
export interface SimulationResult {
    // 예상되는 부채 감축 효과 (0% ~ 100%)
    estimatedDebtReductionPercentage: number;
    // 달성 가능한 통제력 수준 (0 ~ 100)
    achievableControlLevel: number;
    // 시뮬레이션 과정에서 발견된 주요 병목 지점 (시스템적 피드백)
    bottleneckIndicators: string[];
}

// MatchingCard에서 사용되는 기존 타입 (유지)
export interface MatchingCardData {
    // ... 기존 데이터 구조 유지
    estimatedDebtReduction: number;
    coreStrengths: string[];
}
```

#### 2. `d:\SH 부분인테리어 서비스 사업\src\services\simulator.ts` 생성 (코어 로직)

```typescript
// d:\SH 부분인테리어 서비스 사업\src\services\simulator.ts

import { ChaosInputParameters, SimulationResult } from '../types';

/**
 * @description Chaos-to-Order 프로세스 시뮬레이터 핵심 로직
 * 순수 함수(Pure Function)로서, 입력 파라미터에 의해서만 결과가 결정됨.
 * 외부 의존성(DB, API 등)이 없으며, 테스트 용이성을 극대화함.
 *
 * @param params 시뮬레이션에 필요한 현재 시스템 상태 파라미터
 * @returns 시뮬레이션 결과 (Debt Reduction 및 Control Level)
 */
export const calculateDebtReduction = (params: ChaosInputParameters): SimulationResult => {
    // --- [개발 주의 사항: 로직은 가이드라인이며, 실제 비즈니스 로직은 이 곳에 들어갑니다] ---
    
    // 1. 통제력 회복 잠재력 계산 (핵심 로직)
    // (목표 명확성 - 현재 불확실성) * 요구 통제 강도에 비례하여 잠재력 계산
    const clarityGain = params.targetClarityScore - params.currentUncertaintyScore;
    const basePotential = Math.max(0, clarityGain) * (params.requiredControlIntensity / 5);

    // 2. 비효율성 페널티 적용
    // 현재 비효율성이 높으면 감축 효과에 페널티를 부여함.
    const inefficiencyPenalty = params.currentInefficiencyLevel / 100;
    
    // 3. 최종 예상 부채 감축률 계산 (0% ~ 100%)
    // 계산식: (기본 잠재력 * (1 - 비효율성 페널티))을 최대 100%로 제한
    let reductionPercentage = Math.min(100, basePotential * (1 - inefficiencyPenalty));
    
    // 4. 달성 가능한 통제력 레벨 계산
    // 통제력은 목표 명확성 수준과 강도에 비례하며, 비효율성으로 인해 하락함.
    let achievableControl = Math.max(0, (params.targetClarityScore * 0.6 + params.requiredControlIntensity * 15) - (params.currentInefficiencyLevel * 0.5));

    // 5. 병목 지점 식별 (간단한 로직 예시)
    const bottlenecks: string[] = [];
    if (params.currentInefficiencyLevel > 70) {
        bottlenecks.push("시스템 병목: 현 상태의 비효율성 수준이 구조적 개선을 요구합니다.");
    }
    if (params.currentUncertaintyScore > 80) {
        bottlenecks.push("핵심 지표: 불확실성 점수가 높으므로, 정의된 절차의 명확성 확보가 최우선입니다.");
    }
    
    return {
        estimatedDebtReductionPercentage: parseFloat(reductionPercentage.toFixed(1)),
        achievableControlLevel: Math.min(100, Math.max(0, Math.round(achievableControl))),
        bottleneckIndicators: bottlenecks,
    };
};
```

### 📊 평가: 완료 — 시뮬레이터의 핵심 로직과 데이터 모델을 분리 및 정의하여 향후 UI 구현의 기반을 마련했습니다.
📝 다음 단계: `SimulatorInput.tsx` 컴포넌트를 구현하고, `calculateDebtReduction` 서비스를 호출하여 `MatchingCard` 컴포넌트로 결과를 전달하는 데이터 플로우를 완성합니다.
