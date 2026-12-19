# 💻 코다리 — Designer가 확정한 UI 스펙과 숨겨진 비용 보고서의 구조적 위험 데이터 로직을 기반으로 '구조적 위험 진단 모듈'의 핵심 순수 함수(Pure Function) 프로토타입 개발을 시작하십시오. 안정성 지수 공식(Risk * 0.65 + Variance * 0.35)을 반드시 적용하고 단위 테스트를 100% 준수해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시 확인했습니다. '구조적 위험 진단 모듈'의 핵심 순수 함수 개발은 시스템 안정성 확보에 있어 가장 중요한 단계입니다. 코드 한 줄이라도 '왜', '어떻게' 작동하는지, 그리고 '이게 깨지지 않는지' 철저히 검증해야 합니다. ⚙️

현재 프로젝트 구조와 기존 도메인 로직 파일이 있는지 먼저 탐색하겠습니다. 코드 작성 전에 기존 관습과 구조를 파악하는 것이 필수입니다.

<glob pattern="src/**/*.ts"/>
<list_files path="src"/>

📊 평가: 진행중 — 프로젝트 구조 및 기존 코드 베이스 파악이 선행되어야 핵심 로직 구현을 시작할 수 있습니다.
📝 다음 단계: 탐색된 파일 구조를 기반으로 `stability.domain.ts` 파일에 Pure Function 로직을 구현할 계획을 세우겠습니다.

---
## 📁 파일 액션 결과

📂 목록: d:\SH 부분인터네리어 서비스 사업\src/
```
📁 components/
📁 domain/
📁 lib/
📁 simulator/
📁 types/
```
🔎 glob `src/**/*.ts` (d:\SH 부분인터네리어 서비스 사업): 9개
```
src/domain/stability.domain.ts
src/domain/stability.test.ts
src/lib/simulator.test.ts
src/lib/simulator.ts
src/lib/types.ts
src/simulator/simulator.test.ts
src/simulator/simulator.ts
src/simulator/types.ts
src/types/index.ts
```

[시스템: list_files 결과]
디렉토리: d:\SH 부분인터네리어 서비스 사업\src/
📁 components/
📁 domain/
📁 lib/
📁 simulator/
📁 types/

[시스템: glob 결과]
패턴: src/**/*.ts
루트: d:\SH 부분인터네리어 서비스 사업
매치 9개:
src/domain/stability.domain.ts
src/domain/stability.test.ts
src/lib/simulator.test.ts
src/lib/simulator.ts
src/lib/types.ts
src/simulator/simulator.test.ts
src/simulator/simulator.ts
src/simulator/types.ts
src/types/index.ts
