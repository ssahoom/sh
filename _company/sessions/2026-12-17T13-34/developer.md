# 💻 코다리 — Designer가 제작한 '가격 비교 테이블' 프로토타입의 요구사항을 분석하고, TCO 계산 로직(Kodari가 현재 작업 중인 simulator.ts)과 연동할 수 있도록 필요한 프런트엔드 컴포넌트 구조와 API 인터페이스 명세(Mockup)를 정의하십시오. 로직과 UI의 통합 테스트를 염두에 둔 구조로 설계해야 합니다.

💻 코다리: 작업 시작합니다.

Designer가 제공한 '가격 비교 테이블' 스펙을 분석했습니다. 요구사항은 단순한 디자인 구현이 아니라, SH 서비스의 핵심 가치인 '예측 가능한 비용 통제(TCO)'를 시각적으로 증명하는 것이므로, 로직(TCO 계산)과 UI가 완전히 분리되고 테스트 가능한 구조로 설계하는 것이 중요합니다. ⚙️

핵심은 프론트엔드 컴포넌트가 **순수하게 데이터 디스플레이 역할**만 수행하고, 모든 복잡한 계산 로직은 **외부 API (Simulator Service)**를 통해 호출되도록 아키텍처를 정의하는 것입니다. 이렇게 해야 `simulator.ts`의 로직을 UI 변경 없이 단위 테스트할 수 있고, UI 컴포넌트도 상태 관리와 렌더링에만 집중할 수 있습니다.

아래에 API 인터페이스 명세 (Mockup)와 필요한 프론트엔드 컴포넌트 구조를 TypeScript 기반으로 정의합니다.

---

### 🔧 1. API 인터페이스 명세 (Simulator Service Mockup)

TCO 계산 로직(`simulator.ts`)을 감싸는 API 엔드포인트가 필요합니다. 프론트엔드는 이 엔드포인트를 호출하며, 요청(Request)과 응답(Response)은 엄격한 TypeScript 인터페이스를 따릅니다.

**Endpoint:** `POST /api/v1/calculate-solution-score`
**Function:** 프로젝트 정의 파라미터를 받아 TCO 및 Solution Score를 계산합니다.

```typescript
// src/types/simulator.ts

/**
 * 프로젝트 스코프 입력값 정의 (사용자 입력 기반)
 * 이 값들은 simulator.ts의 내부 계산 로직에 전달됩니다.
 */
export interface ProjectScopeInput {
  // 프로젝트의 복잡도 (예: 방 개수, 인테리어 범위)
  scopeComplexity: number; 
  // 예상되는 자재 비용 (사용자가 대략적으로 입력)
  estimatedMaterialCost: number; 
  // 프로젝트 완료 희망 기간 (일 단위)
  targetDurationDays: number; 
  // 고객의 현재 상태 (예: '불확실함', '정리 필요', '이미 계획됨')
  decisionState: 'uncertain' | 'needs_clarity' | 'well_planned';
}

/**
 * TCO 계산 결과 정의 (API 응답 데이터)
 * 이 데이터는 PriceComparisonTable 컴포넌트가 렌더링할 내용입니다.
 */
export interface TcoCalculationResult {
  // 1. 핵심 결과: TCO (Total Cost of Ownership)
  // 예측 가능한 비용 (SH Basic 패키지)
  predictableCost: number; 
  // 불확실한 비용 (Self-Management 또는 일반 서비스 이용 시 발생 가능)
  unpredictableCost: number; 
  // 2. 핵심 지표: 솔루션 점수 (Solution Score)
  // 0.0 ~ 1.0 사이의 점수. 결정 피로 해소 및 가치 제공도를 나타냅니다.
  solutionScore: number; 
  // 3. 비교 데이터: 3단계 구조 비교에 필요한 데이터
  comparisonData: {
    selfManaged: { cost: number, score: number, risk: string }; // 혼돈(Chaos)
    competitorService: { cost: number, score: number, risk: string }; // 불확실성
    shBasicMVP: { cost: number, score: number, risk: string }; // 질서(Order)
  };
}

// API 응답 형태
export type SimulatorApiResponse = TcoCalculationResult;
```

---

### 💻 2. 프런트엔드 컴포넌트 구조 정의 (React/TypeScript)

컴포넌트는 책임 분리 원칙(SRP)을 철저히 지켜야 합니다.

#### A. `ProjectInputForm` (Input Component)
*   **책임:** 사용자로부터 `ProjectScopeInput` 데이터를 수집합니다.
*   **특징:** **순수 컴포넌트**로 설계되어야 합니다. (로직/상태를 직접 갖지 않고, 입력 값만 부모에게 전달).
*   **예시:** `scopeComplexity`를 조절하는 슬라이더, `decisionState`를 선택하는 Radio Button 등.

#### B. `TcoCalculatorContainer` (Container Component)
*   **책임:** 애플리케이션의 상태 관리 및 로직 호출을 담당합니다.
*   **작동:**
    1. `ProjectInputForm`에서 `ProjectScopeInput` 데이터를 받습니다.
    2. `SimulatorService` (API 호출 로직)를 호출하여 `TcoCalculationResult`를 가져옵니다.
    3. 이 결과를 `ComparisonTable` 컴포넌트에 Prop으로 전달합니다.
*   **테스트 용이성:** 모든 비즈니스 로직(API 호출)이 이 컨테이너에 집중되므로, 로직 테스트와 UI 테스트를 분리할 수 있습니다.

#### C. `PriceComparisonTable` (Presentation Component)
*   **책임:** `TcoCalculationResult` 데이터를 받아 Designer가 정의한 고해상도 스펙(`PriceComparisonTable_HF_v2.md`)에 맞춰 시각적으로 렌더링합니다.
*   **특징:** **Props Driven**으로 작동합니다. 내부 로직이 없어야 합니다.
*   **데이터 사용 예시:**
    *   `comparisonData.shBasicMVP.cost`를 사용하여 'SH Basic MVP' 열의 가격을 표시.
    *   `comparisonData.solutionScore`를 사용하여 각 단계별 '질서/혼돈' 상태를 시각화하는 막대 그래프/색상으로 표현.

```tsx
// src/components/PriceComparisonTable.tsx

import React from 'react';
import { TcoCalculationResult } from '../types/simulator';

// 컴포넌트는 데이터를 props로 받습니다.
interface PriceComparisonTableProps {
  results: TcoCalculationResult;
  isLoading: boolean;
}

const PriceComparisonTable: React.FC<PriceComparisonTableProps> = ({ results, isLoading }) => {
  if (isLoading) {
    return <div className="loading-state">데이터 계산 중... ⚙️</div>;
  }

  const { comparisonData } = results;

  // Deep Charcoal Gray (#333333)와 Sage Green (#8FA689)을 엄격히 적용합니다.
  return (
    <div className="price-comparison-container">
      <h1>{/* H1 헤드라인: "어떤 선택이 진정한 비용 절약일까요? SH가 보여주는 명확한 비교." */}</h1>
      
      {/* 3열 테이블 렌더링 */}
      <div className="comparison-table">
        {/* Self-Management (Chaos) Column */}
        <div className="table-column chaos">
          <h2>Self-Management</h2>
          <p>비용: ${comparisonData.selfManaged.cost.toLocaleString()}</p>
          <p className="risk-indicator">{comparisonData.selfManaged.risk}</p>
        </div>

        {/* Competitor Service (Uncertainty) Column */}
        <div className="table-column uncertainty">
          <h2>경쟁사/일반 서비스</h2>
          <p>비용: ${comparisonData.competitorService.cost.toLocaleString()}</p>
          <p className="risk-indicator">{comparisonData.competitorService.risk}</p>
        </div>

        {/* SH Basic MVP (Order) Column - Sage Green 강조 */}
        <div className="table-column order">
          <h2>SH Basic MVP</h2>
          <p className="highlighted-cost">비용: ${comparisonData.shBasicMVP.cost.toLocaleString()}</p>
          <p className="risk-indicator">{comparisonData.shBasicMVP.risk}</p>
        </div>
      </div>

      {/* 솔루션 스코어 시각화 (TCO와 Score를 통합해서 보여줌) */}
      <ScoreVisualizer score={results.solutionScore} />
    </div>
  );
};

export default PriceComparisonTable;
```

---
📊 평가: 완료 — 로직(API)과 UI(컴포넌트)를 분리하여 통합 테스트가 가능한 명확한 아키텍처를 정의했습니다.
📝 다음 단계: TCO 계산 로직이 정의된 `src/lib/simulator.ts`에 위의 `ProjectScopeInput`을 받는 새로운 계산 함수를 추가하고, 이 함수에 대한 단위 테스트를 구축해야 합니다.
