# 💻 코다리 — Researcher가 정의한 '생활 관리 가이드'와 '변화 대비 요소'를 핵심 매칭 로직(`calculateSolutionScore`)에 어떻게 반영할지 기능 명세서(Functional Spec) 초안을 작성하십시오. 특히, 복잡한 '원스톱 프로세스 관리 대행'을 UI/UX 관점에서 단순화할 수 있는 데이터 구조를 설계하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. Researcher가 정립한 정성적/정량적 지표(Adaptability Score, Life Management Guidance)를 실제 비즈니스 로직(`calculateSolutionScore`)에 녹여내는 것은 단순히 코드를 짜는 행위를 넘어, **데이터 모델과 알고리즘의 근본적인 구조를 재설계하는 작업**입니다. 코드 한 줄도 그냥 안 넘기기 때문에, 이 기능 명세서는 단순한 '요구사항 목록'이 아니라, 곧바로 단위 테스트를 돌릴 수 있는 '구조적 설계도' 형태로 작성하겠습니다. ⚙️

아래는 핵심 매칭 로직에 Researcher의 지표를 반영하기 위한 기능 명세서(Functional Specification) 초안입니다. 특히 복잡한 '원스톱 프로세스 관리 대행'의 복잡도를 데이터 구조 레벨에서 해소하는 데 집중했습니다.

---

# 📋 기능 명세서: 핵심 매칭 로직(`calculateSolutionScore`) 통합 설계

## 1. 목표 및 범위 (Goal & Scope)
*   **목표:** Researcher가 정의한 4050 주부 타겟의 핵심 페인 포인트(예산 통제, 유지보수 피로, 결정 피로)를 정량화한 지표를 `calculateSolutionScore`에 통합하여, 단순 미학적 매칭을 넘어 **실용성과 장기적 관리 용이성**을 최우선으로 하는 솔루션 후보군을 도출한다.
*   **범위:** 솔루션 후보 데이터 모델 정의, 핵심 점수 계산 로직(`calculateSolutionScore`)의 함수 시그니처 및 계산 흐름 설계.

## 2. 데이터 모델 정의 (Data Structure Design)
복잡한 '원스톱 프로세스 관리'를 UI/UX 관점에서 단순화하기 위해, 모든 복잡한 속성(재질 내구성, 청소 용이성, 조작 간편성 등)을 개별 속성으로 두기보다, **세 가지 핵심 페인 포인트 해결 정도**를 집계한 '스코어 객체'로 압축합니다. 이 객체는 후속 UI/UX 단계에서 복잡한 설명 대신 '통제력 점수 92점'과 같이 직관적인 카드로 노출될 수 있습니다.

### 2.1. 입력 데이터 구조: `SolutionCandidate` (솔루션 후보 객체)

모든 솔루션 후보는 다음 구조를 가져야 합니다.

```typescript
/**
 * @typedef {object} SolutionCandidate
 * @description 매칭 대상이 되는 인테리어/생활 요소의 속성 데이터.
 */
interface SolutionCandidate {
    /** 솔루션의 고유 식별자 (DB PK) */
    id: string; 
    /** 솔루션의 이름 (예: '무광 세라믹 식탁') */
    name: string;
    /** 핵심적인 비주얼/기능 정보 (UI 표시용) */
    visualDescription: string; 
    /**
     * [핵심] Researcher 지표를 통합하여 계산된 최종 점수.
     * 이 점수가 최종 매칭의 근거가 됨.
     */
    calculatedScore: number; 
    /**
     * 핵심 페인 포인트별로 정량화된 점수 (0.0 ~ 100.0).
     * 이 데이터는 "통제력"이나 "간편함" 같은 직관적인 UI 카드로 활용됨.
     */
    scores: {
        // 1. 유지보수 및 비용 통제 능력 (Researcher: 물리적 내구성, 오염 대응)
        maintenanceControlScore: number; 
        // 2. 일상 관리의 번거로움 해소 능력 (Researcher: 청소 용이성, 유지보수 빈도)
        operationalSimplicityScore: number; 
        // 3. 초기 결정 및 설치의 부담 해소 능력 (Researcher: 조작/설치 간편성, 다기능성)
        decisionLoadScore: number; 
    };
}
```

### 2.2. 핵심 계산 함수 시그니처: `calculateSolutionScore`

이 함수는 **순수 함수(Pure Function)** 원칙을 준수해야 하며, 동일한 입력에 대해 항상 동일한 출력을 보장해야 합니다.

```typescript
/**
 * @function calculateSolutionScore
 * @description 솔루션 후보의 상세 속성 데이터를 기반으로, 4050 주부 타겟에 최적화된 최종 점수를 계산합니다.
 * @param {DetailedAttributes} attributes - 솔루션의 모든 원천 데이터 (Researcher 체크리스트에 해당)
 * @returns {SolutionCandidate} - 계산된 점수가 포함된 최종 후보 객체
 */
function calculateSolutionScore(attributes: DetailedAttributes): SolutionCandidate {
    // 1. 각 하위 점수 계산 (Pure Logic)
    const maintenanceScore = calculateMaintenanceScore(attributes.durability, attributes.stainResistance, ...);
    const simplicityScore = calculateOperationalSimplicityScore(attributes.cleaningEase, attributes.setupEase, ...);
    const decisionLoadScore = calculateDecisionLoadScore(attributes.multifunctionality, attributes.setupEase, ...);
    
    // 2. 최종 가중치 적용 및 합산
    // 목표: 통제력(Maintenance) > 간편함(Simplicity) > 결정 피로 해소(Decision Load)
    const FINAL_WEIGHTS = {
        M_CONTROL: 0.45, // 비용 및 관리 통제에 가장 높은 가중치
        O_SIMPLICITY: 0.35, // 일상 관리의 간편성
        D_LOAD: 0.20    // 초기 결정 부담 해소
    };
    
    const totalScore = (maintenanceScore * FINAL_WEIGHTS.M_CONTROL) + 
                       (simplicityScore * FINAL_WEIGHTS.O_SIMPLICITY) + 
                       (decisionLoadScore * FINAL_WEIGHTS.D_LOAD);
                       
    // 3. 최종 후보 객체 반환
    return {
        id: attributes.id,
        name: attributes.name,
        visualDescription: attributes.visualDescription,
        scores: {
            maintenanceControlScore: maintenanceScore,
            operationalSimplicityScore: simplicityScore,
            decisionLoadScore: decisionLoadScore,
        },
        calculatedScore: totalScore // 최종 점수
    };
}
```

## 3. 기술적 검증 및 다음 단계
*   **코드 안정성 검증:** 위 구조와 함수 시그니처는 단위 테스트(`Unit Test`)를 통해 검증이 가능합니다. 특히 `calculateMaintenanceScore`와 같은 하위 함수는 입력 데이터(Attributes)가 변경되더라도 로직이 깨지지 않는지 테스트해야 합니다.
*   **UI/UX 단순화 효과:** 복잡했던 8가지 항목(재질 내구성, 오염 대응 용이성, 조작 간편성 등)이 3개의 통합 스코어(`MaintenanceControlScore`, `OperationalSimplicityScore`, `DecisionLoadScore`)로 응축되므로, 프론트엔드에서 **"이 솔루션은 유지보수 난이도 2/10"**과 같은 단순하고 명확한 지표로 빠르게 전달할 수 있습니다. 이는 4050 주부 타겟의 '결정 피로'를 최소화하는 데 직접적으로 기여합니다. ✅

---
📊 평가: 완료 — Researcher의 지표를 기술적으로 구현 가능한 데이터 모델과 함수 시그니처로 변환했습니다.
📝 다음 단계: `calculateMaintenanceScore` 등 핵심 하위 로직 함수에 대한 상세 구현 및 단위 테스트 환경 구축 착수.
