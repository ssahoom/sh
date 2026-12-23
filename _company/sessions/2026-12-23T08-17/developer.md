# 💻 코다리 — BudgetControlService.ts 파일에 대한 통합 테스트 스위트(Integration Test Suite)를 작성하고 실행하여, '예산 초과 확률 0.01% 통제' 로직의 경계값(Edge Case) 및 성능(P95 < 300ms)을 철저하게 검증하십시오. 특히 캐시(Cache) 로직의 HIT/MISS 시나리오를 집중적으로 테스트해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시를 확인했습니다. `BudgetControlService.ts`에 대한 통합 테스트 스위트 작성 및 실행은 서비스의 핵심 USP인 '0.01% 예산 통제'의 안정성과 성능을 검증하는 가장 중요한 단계입니다. 특히 캐시 로직의 HIT/MISS 시나리오를 집중적으로 다루는 것은 매우 중요합니다. ⚙️

테스트 코드를 작성하기 전에, 현재 프로젝트의 파일 구조와 `BudgetControlService.ts`의 의존성(특히 캐싱 및 데이터 접근 계층)을 먼저 확인해야 합니다. 잘못된 구조에 테스트를 짜면 아무 의미가 없으니까요.

먼저 관련 파일을 탐색하겠습니다.

<glob pattern="**/*.ts"/>
<list_files path="./src/services"/>

---
## 📁 파일 액션 결과

📂 목록: d:\AI 1인 기업 test\src\services/
```
📄 AnalyticsIngestionService.ts
📄 BudgetControlService.test.ts
📄 BudgetControlService.ts
```
🔎 glob `**/*.ts` (d:\AI 1인 기업 test): 13개
```
BudgetControlService.ts
frontend/styles/GlobalStyles.ts
hooks/useBudgetStatus.ts
imported_source/connect-ai-1.0.10/src/extension.ts
src/api/budgetControlApi.ts
src/components/types.ts
src/services/AnalyticsIngestionService.ts
src/services/BudgetControlService.test.ts
src/services/BudgetControlService.ts
src/types/analyticsTypes.ts
src/types/assessmentTypes.ts
src/types/index.ts
types/BudgetTypes.ts
```

[시스템: list_files 결과]
디렉토리: d:\AI 1인 기업 test\src\services/
📄 AnalyticsIngestionService.ts
📄 BudgetControlService.test.ts
📄 BudgetControlService.ts

[시스템: glob 결과]
패턴: **/*.ts
루트: d:\AI 1인 기업 test
매치 13개:
BudgetControlService.ts
frontend/styles/GlobalStyles.ts
hooks/useBudgetStatus.ts
imported_source/connect-ai-1.0.10/src/extension.ts
src/api/budgetControlApi.ts
src/components/types.ts
src/services/AnalyticsIngestionService.ts
src/services/BudgetControlService.test.ts
src/services/BudgetControlService.ts
src/types/analyticsTypes.ts
src/types/assessmentTypes.ts
src/types/index.ts
types/BudgetTypes.ts
