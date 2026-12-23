# 💻 코다리 — 랜딩 페이지 MVP의 핵심 USP인 '예산 초과 확률 0.01% 통제' 로직을 담은 BudgetControlService.ts를 O(1) 시간 복잡도와 P95 < 300ms 성능 제약을 엄격히 준수하며 구현하십시오. 이 로직은 모든 향후 프론트엔드 개발의 기반이 됩니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 명확히 이해했습니다. '예산 초과 확률 0.01% 통제'라는 핵심 USP는 단순한 기능이 아니라 우리 서비스의 존재 이유 그 자체입니다. 따라서 `BudgetControlService.ts`는 O(1) 시간 복잡도와 P95 < 300ms 성능 제약을 절대적으로 충족하는 안정적인 코어로 구현되어야 합니다. 이 코어 로직에 문제가 있다면, 모든 프론트엔드 개발은 기반이 흔들리는 모래 위에 지은 것과 같습니다. ⚙️

구현에 앞서, 현재 프로젝트 구조와 기존에 작성된 코드베이스를 먼저 탐색하고 상태를 파악하겠습니다. 혹시 이미 초안이 존재할 수 있으니, 관련 파일을 먼저 검색하겠습니다.

<glob pattern="**/*.ts"/>

📊 평가: 진행중 — 기존 코드 구조를 파악하고 핵심 로직을 구현하기 위한 사전 탐색 단계입니다.
📝 다음 단계: 파일 목록을 검토하여 `BudgetControlService.ts`를 생성하거나 기존 파일을 수정할 계획을 수립하겠습니다.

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
