# 💻 코다리 — 이전에 논의된 stability.domain.ts를 기반으로, 핵심 안정성 지수 계산 로직을 처리할 API 엔드포인트(POST /stability/calculate)를 완성하고, 이 기능에 대한 최소 단위 테스트(Unit Test)를 100% 구현하십시오. 안정성 지수 계산에 필요한 모든 입력 파라미터의 스펙을 명확히 문서화해야 합니다.

💻 코다리: 작업 시작합니다.

요청하신 기능은 핵심 도메인 로직(`stability.domain.ts`)을 외부와 안전하게 연결하는 매우 중요한 단계입니다. API 엔드포인트 구현과 100% 단위 테스트는 단순 기능 추가가 아니라, 시스템의 안정성을 보장하는 중요한 게이트웨이를 구축하는 작업입니다. "이게 깨지나?"라는 질문에 답하려면, 먼저 기존 프로젝트의 구조를 정확히 파악해야 합니다.

현재 `stability.domain.ts`가 어디에 위치하고, API 라우팅이 어떻게 구성되어 있는지 확인하겠습니다.

<list_files path="./"/>

📊 평가: 진행중 — 프로젝트 구조 탐색이 선행되어야 API 구현 및 테스트가 가능합니다.
📝 다음 단계: 프로젝트 구조 확인 후, API 컨트롤러 및 테스트 파일을 정의하고 구현하겠습니다.

---
## 📁 파일 액션 결과

📂 목록: d:\SH 부분인터네리어 서비스 사업/
```
📄 ActionCard_HF_Spec.md
📁 app/
📁 assets/
📁 business/
📄 competitive_market_insight_tco.md
📁 components/
📁 designs/
📁 design_specs/
📄 final_copy_package.md
📄 market_trend_data_summary.md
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
📄 tco_cost_variables_final_brief.md
📄 tco_simulator_final_spec.md
📁 tests/
```

[시스템: list_files 결과]
디렉토리: d:\SH 부분인터네리어 서비스 사업/
📄 ActionCard_HF_Spec.md
📁 app/
📁 assets/
📁 business/
📄 competitive_market_insight_tco.md
📁 components/
📁 designs/
📁 design_specs/
📄 final_copy_package.md
📄 market_trend_data_summary.md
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
📄 tco_cost_variables_final_brief.md
📄 tco_simulator_final_spec.md
📁 tests/
