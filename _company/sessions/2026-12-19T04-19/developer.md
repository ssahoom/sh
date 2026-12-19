# 💻 코다리 — 위에서 정의된 SI 시뮬레이터의 기능 요구사항(Functional Requirements)을 바탕으로, MVP 구현에 필요한 백엔드 및 프론트엔드 컴포넌트 레벨의 기술 사양(Technical Specifications)을 작성하십시오. 특히, 위험 변수 입력 및 SI 지수 계산 API의 명세와 통합 테스트 계획을 선행적으로 수립하십시오.

💻 코다리: 작업 시작합니다.

사용자님의 지시를 확인했습니다. SI 시뮬레이터의 기능적 요구사항(UX Flow)을 바탕으로 MVP 구현에 필요한 기술 사양(Technical Specifications)을 정의하는 작업이 필요합니다. 코드 한 줄도 그냥 넘어갈 수 없으니, 백엔드와 프론트엔드 간의 계약(Contract)과 테스트 계획을 가장 견고하게 잡는 것이 중요합니다. ⚙️

현재 Designer가 제시한 플로우는 '상황 기반 질문'을 통해 복잡한 금융 데이터를 간접적으로 수집하는 방식입니다. 따라서 백엔드는 이 **질적 입력(Qualitative Input)**을 **양적 위험 변수(Quantitative Risk Variables: DCR, IRP 등)**로 변환하는 로직을 핵심적으로 포함해야 합니다.

아래에 MVP 구현을 위한 기술 사양을 작성했습니다.

---

## ⚙️ SI 시뮬레이터 MVP 기술 사양서

### 1. 백엔드 (Backend) 명세: Risk Calculation API

백엔드는 Python/FastAPI를 기반으로 구축되며, 핵심은 `RiskCalculator` 서비스입니다.

#### 1.1. API 엔드포인트 정의
| 속성 | 값 |
| :--- | :--- |
| **메서드** | `POST` |
| **URI** | `/api/v1/sim/calculate_si` |
| **목적** | 사용자 입력 (상황 기반)을 받아 SI 지수를 계산하고 상태 플래그를 반환한다. |
| **인증** | Rate Limiting 적용 (MVP 단계에서는 생략 가능하나, 고려 대상) |

#### 1.2. 요청 바디 (Request Body - Input)
사용자가 Designer 플로우에서 선택한 상황 기반 질문의 결과를 받아옵니다. 입력 타입은 `enum`을 사용해 상태를 명확히 합니다.

**TypeScript/JSON Schema (Request Body)**
```typescript
interface SimulatorInput {
    // Q1: 예상치 못한 큰 지출 여부 (DCR/IRP의 간접적 변수)
    unexpectedMajorExpenditure: 'none' | 'sometimes' | 'frequently'; 
    
    // Q2: 비상 자금 여부 (재정 통제력 변수)
    emergencyFundStatus: 'not_ready' | 'partially_ready' | 'fully_ready'; 
    
    // Q3: 외부 위험 변수 (업체 재정 상태 불안감)
    externalCompanyStability: 'very_unstable' | 'moderate_unstable' | 'stable';
    
    // [향후 확장] Q4, Q5: 다른 핵심 위험 변수들이 추가될 때 사용할 자리
    // ...
}
```

#### 1.3. 응답 바디 (Response Body - Output)
단순히 SI 지수만 반환하는 것이 아니라, 프론트엔드가 UI/UX를 조건부로 렌더링할 수 있도록 **상태 플래그**를 반드시 함께 반환합니다.

**TypeScript/JSON Schema (Response Body)**
```typescript
interface SIResult {
    // 최종 계산된 SI 지수 (0.0 ~ 1.0 사이)
    siIndex: number; 
    
    // SI >= 0.75 일 때 TRUE. (Sage Green Glow를 띄울지 결정)
    isOptimalAnxiety: boolean; 
    
    // 계산 과정에서 발생한 에러 메시지 (Robustness 확보)
    error?: string; 
}
```

#### 1.4. 핵심 로직 정의: `RiskCalculator`
`RiskCalculator` 함수는 입력된 `SimulatorInput`을 받아 다음과 같은 프로세스를 거칩니다.

1.  **Mapping**: `SimulatorInput`의 각 값(예: `'frequently'`)을 내부적으로 정의된 **가중치(Weight)**에 매핑하여 정량적 위험 변수(DCR_score, IRP_score, ETC)로 변환합니다.
2.  **Calculation**: 내부 공식에 따라 SI 지수를 계산합니다.
    $$SI = 1 - (\sum_{i=1}^{n} W_i \cdot R_i)$$
    *(여기서 $W_i$는 각 위험 변수의 가중치, $R_i$는 변환된 위험 점수입니다.)*
3.  **Validation**: 계산된 `siIndex`가 0.0 ~ 1.0 범위 내에 있는지 검증합니다.
4.  **Flagging**: `siIndex >= 0.75` 일 경우 `isOptimalAnxiety: true`를 설정합니다.

### 2. 프론트엔드 (Frontend) 명세: Simulator Component

프론트엔드는 React/TypeScript를 기반으로 구현되며, `SimulatorForm` 컴포넌트가 핵심입니다.

#### 2.1. 컴포넌트 구조
*   **`SimulatorForm`**: 사용자가 Contextual Input (질문 1/3, 2/3, 3/3)을 선택하는 폼 컴포넌트.
*   **`ResultDisplay`**: 백엔드로부터 `SIResult`를 받아 SI 지수와 상태 플래그에 따라 시각적 결과를 렌더링하는 컴포넌트.

#### 2.2. 상태 관리 및 로직
| 상태/로직 | 설명 | 책임 |
| :--- | :--- | :--- |
| **`formState`** | 현재 사용자의 모든 선택 값 (`SimulatorInput` 구조와 일치). | `SimulatorForm` |
| **`isLoading`** | API 호출 중 상태 (UI에 로딩 스피너 표시). | `SimulatorForm` |
| **`siResult`** | 백엔드 응답 (`SIResult` 구조)을 저장. | `SimulatorForm` |
| **`handleSubmission`** | 1. `formState`를 API 요청 바디로 변환. 2. `/api/v1/sim/calculate_si` 호출. 3. 에러 처리 및 응답 상태 저장. | `SimulatorForm` |
| **`ConditionalRendering`** | `siResult.isOptimalAnxiety` 플래그에 따라 `ResultDisplay` 컴포넌트의 디자인(Sage Green Glow 적용 여부)을 결정. | `ResultDisplay` |

### 3. 통합 테스트 계획 (Integration Test Plan)

로직의 견고성을 확보하는 것이 최우선 목표이므로, 통합 테스트를 통해 FE와 BE의 계약이 정확히 지켜지는지 확인해야 합니다.

#### 3.1. 테스트 케이스: 성공 경로 (Happy Path)
*   **테스트 목표:** 사용자가 모든 질문에 '안심' 상태(예: `fully_ready`, `stable`)를 선택했을 때, SI 지수가 0.75 이상으로 정확히 계산되고 `isOptimalAnxiety: true`가 반환되는지 확인.
*   **검증 항목:** FE가 `isOptimalAnxiety: true`를 수신했을 때, `Sage Green Glow`가 올바르게 적용되는지 시각적으로 검증.

#### 3.2. 테스트 케이스: 실패/위험 경로 (Failure Path)
*   **테스트 목표:** 사용자가 모든 질문에 '불안/위험' 상태(예: `not_ready`, `very_unstable`)를 선택했을 때, SI 지수가 0.75 미만으로 정확히 계산되고 `isOptimalAnxiety: false`가 반환되는지 확인.
*   **검증 항목:** FE가 `isOptimalAnxiety: false`를 수신했을 때, 불안감을 상징하는 중립적/경고 색상이 표시되는지 검증.

#### 3.3. 테스트 케이스: 경계 조건 (Edge Case)
*   **테스트 목표:** SI 지수가 정확히 0.75인 값을 입력했을 때, `isOptimalAnxiety: true`가 반환되는지 확인. (경계 조건 검증)
*   **검증 항목:** API 응답의 `siIndex` 값과 `isOptimalAnxiety` 플래그가 일치하는지 확인.

---
📊 평가: 완료 — 기능적 요구사항을 백엔드/프론트엔드의 구체적인 계약(API Spec)과 검증 계획(Test Plan)으로 전환하여 MVP 구현의 청사진을 완성했습니다.
📝 다음 단계: 백엔드 로직(RiskCalculator)의 단위 테스트 스위트(`test_risk_calculator.py`)를 작성하고 실행하여, 핵심 SI 지수 계산 로직의 견고성을 최우선으로 검증해야 합니다.
