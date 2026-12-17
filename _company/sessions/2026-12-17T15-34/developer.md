# 💻 코다리 — 디자이너가 확정한 TCO 정의를 바탕으로, 핵심 로직인 Total Cost of Ownership(TCO) 계산을 위한 순수 함수를 구현하십시오. 이 함수는 외부 상태 변경 없이 입력 인수에만 의존해야 하며, 반드시 해당 로직의 안정성을 검증하는 단위 테스트를 `tests/` 폴더에 선행 작성해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 확인했습니다. TCO 계산 로직을 순수 함수로 구현하고, 안정성을 확보하기 위한 단위 테스트를 선행하는 것이 최우선 과제입니다. 코드 한 줄도 검증 없이 넘길 수 없으니, 현재 코드 베이스 구조를 먼저 파악하겠습니다. ⚙️

우선 프로젝트 루트 디렉토리를 탐색해서 `src/lib/simulator.ts`와 테스트 파일들이 어디에 위치하는지 확인하겠습니다.

<list_files path="."/>

📊 평가: 진행중 — 핵심 로직의 현황과 테스트 환경을 파악하는 단계입니다.
📝 다음 단계: 프로젝트 파일 구조를 분석하여 `simulator.ts`의 현재 상태를 확인하겠습니다.

---
## 📁 파일 액션 결과

📂 목록: d:\SH 부분인터네리어 서비스 사업/
```
📄 ActionCard_HF_Spec.md
📁 app/
📁 assets/
📁 business/
📁 components/
📁 designs/
📄 final_copy_package.md
📄 product_structure_system_designer.md
📁 reports/
📄 research_task_2_kickoff.md
📁 sessions/
📄 shorts_reels_scripts_v3.md
📄 sh_ab_test_final_assets_v1.md
📁 sh_design_brief/
📁 sh_design_system/
📄 simulator.test.ts
📄 simulator.ts
📁 src/
📁 tests/
```

[시스템: list_files 결과]
디렉토리: d:\SH 부분인터네리어 서비스 사업/
📄 ActionCard_HF_Spec.md
📁 app/
📁 assets/
📁 business/
📁 components/
📁 designs/
📄 final_copy_package.md
📄 product_structure_system_designer.md
📁 reports/
📄 research_task_2_kickoff.md
📁 sessions/
📄 shorts_reels_scripts_v3.md
📄 sh_ab_test_final_assets_v1.md
📁 sh_design_brief/
📁 sh_design_system/
📄 simulator.test.ts
📄 simulator.ts
📁 src/
📁 tests/
