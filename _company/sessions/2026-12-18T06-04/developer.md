# 💻 코다리 — Researcher가 정의한 안정성 지수 공식(Uncertainty_Score = (Risk_Normalized * 0.65) + (Variance_Normalized * 0.35))을 엄격히 준수하는 코드를 `src/domain/stability.domain.ts`에 Pure Function 형태로 구현하십시오. 동시에 이 도메인 로직이 예외 케이스를 완벽히 커버하는 단위 테스트(`src/domain/stability.test.ts`)를 작성하고 실행하여 안정성을 검증하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항은 매우 명확합니다. 핵심 도메인 로직의 안정성 확보가 최우선 과제입니다. 제가 이 로직을 구현하고 테스트할 때, 코드가 '깨지지 않도록' 설계하는 것이 가장 중요합니다. 순수 함수(Pure Function) 원칙을 준수하고, 모든 예외 케이스를 Unit Test로 커버하는 것이 목표입니다. ⚙️

먼저 현재 프로젝트 구조를 탐색하고, 관련 파일들의 현재 상태를 확인하겠습니다.

<glob pattern="src/domain/**/*.ts"/>
<glob pattern="src/domain/**/*.test.ts"/>

📊 평가: 진행중 — 파일 존재 유무 및 현재 상태 파악이 선행되어야 정확한 구현 및 테스트 계획 수립이 가능합니다.
📝 다음 단계: 탐색 결과에 따라 `src/domain/stability.domain.ts`와 `src/domain/stability.test.ts`를 구현 또는 수정하겠습니다.

---
## 📁 파일 액션 결과

🔎 glob `src/domain/**/*.ts` (d:\SH 부분인터네리어 서비스 사업): 2개
```
src/domain/stability.domain.ts
src/domain/stability.test.ts
```
🔎 glob `src/domain/**/*.test.ts` (d:\SH 부분인터네리어 서비스 사업): 1개
```
src/domain/stability.test.ts
```

[시스템: glob 결과]
패턴: src/domain/**/*.ts
루트: d:\SH 부분인터네리어 서비스 사업
매치 2개:
src/domain/stability.domain.ts
src/domain/stability.test.ts

[시스템: glob 결과]
패턴: src/domain/**/*.test.ts
루트: d:\SH 부분인터네리어 서비스 사업
매치 1개:
src/domain/stability.test.ts
