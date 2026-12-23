# 💻 코다리 — BudgetControlService.ts 파일에 대해 확보된 파일 구조를 기반으로 '항목별 상세 비용 분해 시뮬레이터'의 통합 테스트 스위트를 구현하고, 0.01% 예산 통제 로직의 경계값(Edge Case) 안정성 및 P95 < 300ms 성능 제약을 검증하는 코드를 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. `BudgetControlService.ts`의 통합 테스트 스위트 구현은 현재 프로젝트의 핵심 USP('0.01% 예산 통제')의 안정성과 성능(P95 < 300ms)을 검증하는 가장 중요한 작업입니다. 코드가 깨지거나 로직이 흔들리면 안 됩니다.

테스트 코드를 작성하기 전에, 현재 서비스 로직과 데이터 구조를 완벽히 파악해야 합니다. 특히 '항목별 상세 비용 분해 시뮬레이터'의 핵심 계산 로직과 0.01% 통제 로직이 어떤 인터페이스를 가지는지 확인하는 것이 선행되어야 합니다.

먼저 프로젝트 구조를 탐색하여 `BudgetControlService.ts` 파일을 찾고, 그 내용을 읽어보겠습니다.

<glob pattern="**/*.ts"/>

---
## 📁 파일 액션 결과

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
