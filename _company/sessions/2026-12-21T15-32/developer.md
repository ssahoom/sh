# 💻 코다리 — 새로 생성된 Chaos_Trigger_Variability_Data.json 파일을 기반으로, 핵심 USP인 '1.01% 예산 오차율'과 'Chaos State (5% 이상 이탈)'를 검증하는 통합 테스트 스크립트를 작성하십시오. 이 스크립트는 Min/Max 경계 조건과 P95 < 300ms 성능 요구사항을 모두 만족하도록 설계되어야 합니다.

💻 코다리: 작업 시작합니다.

요구하신 통합 테스트 스크립트는 핵심 USP인 '1.01% 예산 통제'와 'Chaos State'라는 민감한 경계 조건, 그리고 프로덕션 레벨의 성능 요구사항(P95 < 300ms)을 모두 검증해야 하므로, 단순한 유닛 테스트를 넘어선 통합 검증 스크립트가 필요합니다. 코드 한 줄도 그냥 넘어갈 수 없죠. ⚙️

가장 먼저, 테스트의 기반이 되는 `Chaos_Trigger_Variability_Data.json` 파일의 위치와 구조를 확인해야 합니다. 데이터 계약(Data Contract)이 명확해야 정확한 검증이 가능합니다.

파일을 탐색하고 현재 작업 환경에 존재하는지 확인하겠습니다.

<list_files path="."/>

📊 평가: 진행중 — 통합 테스트 스크립트 작성을 위해 핵심 입력 데이터 파일의 존재 및 구조 확인이 선행되어야 함.
📝 다음 단계: 데이터 파일(`Chaos_Trigger_Variability_Data.json`)이 발견되면, 이를 기반으로 Python/Pytest를 활용한 통합 테스트 스크립트(`test_budget_control.py`)를 작성하고 P95 성능 검증 로직을 추가할 예정입니다.

---
## 📁 파일 액션 결과

📂 목록: d:\AI 1인 기업 test/
```
📁 40_템플릿/
📄 acad.err
📁 ai 자동화 캐드/
📄 antigravity.config.json
📄 app.py
📄 ask_local.py
📁 backend/
📄 batch_generator.py
📄 build_vsix.py
📄 check_models.py
📁 codary/
📄 company_state.json
📁 components/
📄 connect-ai-lab-1.0.10.vsix
📄 Extensions
📄 Final_Concept_B_C_Design_Specs.md
📄 final_design_brief.md
📄 Final_Design_Brief_Concepts_B_C.md
📄 Final_Instagram_Design_Brief.md
📄 Final_QA_Checklist_SI_Index.md
📄 Final_Sign_off_SI_Index_Gauge.md
📄 Final_SIIndex_Signoff_Brief.md
📄 Final_SI_Index_Gauge_Design_Brief.md
📄 Final_Thumbnail_Design_Brief_SH.md
📁 frontend/
📄 GEMINI.md
📄 git
📁 hooks/
📁 imported_source/
📄 install_direct.bat
📄 install_extension.bat
📄 install_extension.py
📄 local_agent_executor.py
📄 Mockup_Final_Design_Specs_Concepts_A_B_C.md
📁 mockup_prototypes/
📄 Mockup_QA_Checklist.md
📁 mvp_budget_controller/
📄 MVP_Final_Design_Approval_Brief.md
📄 ollama_client.py
📁 outputs/
📁 pages/
📄 patch_connect_ai.py
📄 PoC_Report_Data_Source_Review.md
📁 prototypes/
📁 qa/
📄 QA_SIIndexGauge_Final_Design_Brief.md
📄 README.md
📄 researcher_data_sources.json
📁 services/
📁 sessions/
📄 SH_Design_System_Guide.md
📄 SH_Visual_Guidelines_Draft.md
📄 SI_Index_Component_Design_Brief.md
📄 SI_Index_Edge_Case_QA_Guide.md
📄 SI_Index_Gauge_Final_Design_Brief.md
📄 SI_Index_Gauge_Final_Design_Spec.md
📄 SI_Index_Visual_Refinement_Brief.md
📁 src/
📁 tests/
📄 test_ollama.py
📁 tools/
📄 topics.txt
📁 types/
📁 visual_drafts/
📁 _company/
📁 _sessions/
```

[시스템: list_files 결과]
디렉토리: d:\AI 1인 기업 test/
📁 40_템플릿/
📄 acad.err
📁 ai 자동화 캐드/
📄 antigravity.config.json
📄 app.py
📄 ask_local.py
📁 backend/
📄 batch_generator.py
📄 build_vsix.py
📄 check_models.py
📁 codary/
📄 company_state.json
📁 components/
📄 connect-ai-lab-1.0.10.vsix
📄 Extensions
📄 Final_Concept_B_C_Design_Specs.md
📄 final_design_brief.md
📄 Final_Design_Brief_Concepts_B_C.md
📄 Final_Instagram_Design_Brief.md
📄 Final_QA_Checklist_SI_Index.md
📄 Final_Sign_off_SI_Index_Gauge.md
📄 Final_SIIndex_Signoff_Brief.md
📄 Final_SI_Index_Gauge_Design_Brief.md
📄 Final_Thumbnail_Design_Brief_SH.md
📁 frontend/
📄 GEMINI.md
📄 git
📁 hooks/
📁 imported_source/
📄 install_direct.bat
📄 install_extension.bat
📄 install_extension.py
📄 local_agent_executor.py
📄 Mockup_Final_Design_Specs_Concepts_A_B_C.md
📁 mockup_prototypes/
📄 Mockup_QA_Checklist.md
📁 mvp_budget_controller/
📄 MVP_Final_Design_Approval_Brief.md
📄 ollama_client.py
📁 outputs/
📁 pages/
📄 patch_connect_ai.py
📄 PoC_Report_Data_Source_Review.md
📁 prototypes/
📁 qa/
📄 QA_SIIndexGauge_Final_Design_Brief.md
📄 README.md
📄 researcher_data_sources.json
📁 services/
📁 sessions/
📄 SH_Design_System_Guide.md
📄 SH_Visual_Guidelines_Draft.md
📄 SI_Index_Component_Design_Brief.md
📄 SI_Index_Edge_Case_QA_Guide.md
📄 SI_Index_Gauge_Final_Design_Brief.md
📄 SI_Index_Gauge_Final_Design_Spec.md
📄 SI_Index_Visual_Refinement_Brief.md
📁 src/
📁 tests/
📄 test_ollama.py
📁 tools/
📄 topics.txt
📁 types/
📁 visual_drafts/
📁 _company/
📁 _sessions/
