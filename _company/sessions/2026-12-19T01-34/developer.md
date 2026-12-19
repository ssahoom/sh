# 💻 코다리 — Designer가 확정한 V3.0 UI/UX 스펙과 Writer가 완성한 카피를 활용하여, SI 시뮬레이터 프론트엔드 컴포넌트 구현 및 API 통합 작업을 최우선으로 진행하십시오. API 호출 시 예외 처리(Error Handling) 및 상태 플래그 명시를 철저히 준수해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항 및 자율 사이클 메모리를 검토했습니다. 현재 가장 중요한 것은 Designer가 확정한 V3.0 UI/UX 스펙과 Writer의 카피를 실제 작동하는 프론트엔드 컴포넌트에 녹여내고, 핵심 SI 계산 API와의 통합을 견고하게 만드는 것입니다. 특히 에러 핸들링과 상태 플래그 명시가 최우선입니다.

기존 메모리([2026-12-18] API 엔드포인트 통합 연동)를 바탕으로, 이제는 구조화된 컴포넌트 레벨의 구현에 집중하겠습니다.

먼저 현재 프로젝트의 구조와 관련 파일들을 파악하고, SI 시뮬레이터 컴포넌트가 위치할 가능성이 높은 디렉토리를 탐색하겠습니다.

<glob pattern="**/*.tsx" files="src"/>
<list_files path="src"/>

📊 평가: 진행중 — 프론트엔드 컴포넌트 구현을 위한 현재 코드 베이스 탐색 단계입니다.
📝 다음 단계: 탐색된 파일 구조를 바탕으로 `StabilitySimulator.tsx` 컴포넌트의 구현을 시작합니다.

---
## 📁 파일 액션 결과

📂 목록: d:\SH 부분인터네리어 서비스 사업\src/
```
📁 components/
📁 domain/
📁 lib/
📁 logic/
📁 simulator/
📁 types/
📁 utils/
```
🔎 glob `**/*.tsx` (d:\SH 부분인터네리어 서비스 사업): 3개
```
components/MatchingCard.tsx
src/components/AssuranceGauge.tsx
src/components/MatchingCard/MatchingCard.tsx
```

[시스템: list_files 결과]
디렉토리: d:\SH 부분인터네리어 서비스 사업\src/
📁 components/
📁 domain/
📁 lib/
📁 logic/
📁 simulator/
📁 types/
📁 utils/

[시스템: glob 결과]
패턴: **/*.tsx
루트: d:\SH 부분인터네리어 서비스 사업
매치 3개:
components/MatchingCard.tsx
src/components/AssuranceGauge.tsx
src/components/MatchingCard/MatchingCard.tsx
