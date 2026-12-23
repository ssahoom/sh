# 💻 코다리 — BudgetControlService.ts에 대한 통합 테스트 스위트(Unit Test Suite) 작성을 시작하십시오. 특히 캐싱 로직의 HIT/MISS 시나리오와 재정적 통제 로직의 안정성(0.01% 통제)을 집중적으로 검증하는 테스트 케이스를 작성하고 실행하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시사항을 확인했습니다. `BudgetControlService.ts`의 통합 테스트 스위트를 작성하는 것은 코어 로직의 안정성과 성능 제약(0.01% 통제, P95 < 300ms)을 검증하는 가장 중요한 작업입니다. 코드 한 줄도 그냥 안 넘깁니다. 테스트 케이스를 작성하기 전에, 현재 서비스 로직과 캐싱 메커니즘이 어떻게 구현되어 있는지 정확히 파악해야 합니다.

먼저 프로젝트 구조를 탐색하고, `BudgetControlService.ts`의 현재 내용을 읽어보겠습니다.

<glob pattern="**/*.ts"/>
<list_files path="src/services"/>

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
