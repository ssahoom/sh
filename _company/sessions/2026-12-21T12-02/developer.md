# 💻 코다리 — 핵심 USP인 '1.01% 예산 오차율' 로직을 Mock 환경에 구현하고, 예산 지수(Ratio)가 1.2를 초과하는 'Chaos' 상태 발생 시 P95 지연 시간 300ms 미만을 유지하는지 검증할 수 있는 구체적인 백엔드 테스트 스크립트 및 API 엔드포인트를 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시사항은 핵심 USP인 '1.01% 예산 오차율' 로직의 Mock 환경 구현과, 예산 지수(Ratio)가 1.2를 초과하는 'Chaos' 상태 시 성능 요구사항(P95 < 300ms) 충족 여부를 검증하는 테스트 스크립트 및 API 엔드포인트 작성을 요청하는 것입니다. ⚙️

이건 단순한 로직 구현이 아니라, 서비스의 핵심 경쟁력을 증명하는 가장 중요한 단계입니다. 코드 한 줄도 무조건 테스트 가능하게 만들어야 합니다.

우선, 기존 프로젝트 구조와 어떤 파일들이 존재하는지 탐색부터 시작하겠습니다. 코드를 새로 작성하기 전에, 어디에 이 백엔드 로직을 배치해야 하는지 파악하는 게 우선입니다.

<list_files path="."/>
<glob pattern="**/*.py"/>
<glob pattern="**/*.test.py"/>

📊 평가: 진행중 — 현재 프로젝트 구조를 탐색하여 핵심 백엔드 로직 및 테스트 파일의 위치를 파악하는 중입니다.
📝 다음 단계: 탐색 결과에 따라, FastAPI 기반의 예산 지수 계산 API 엔드포인트와 성능 검증을 포함하는 단위/통합 테스트 스크립트를 작성하겠습니다.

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
🔎 glob `**/*.py` (d:\AI 1인 기업 test): 59개
```
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app.py
ask_local.py
backend/risk_calculator.py
batch_generator.py
build_vsix.py
check_models.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/business/tools/paypal_revenue.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/lint_test.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/pack_apply.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/pwa_setup.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/web_init.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/web_preview.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools/music_generate.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools/music_studio_setup.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools/music_to_video.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/tools/google_calendar_write.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/tools/telegram_setup.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/auto_planner.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/channel_full_analysis.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/comment_harvester.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/competitor_brief.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/my_videos_check.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/telegram_notify.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/trend_sniper.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/youtube_account.py
imported_source/connect-ai-1.0.10/fix.py
imported_source/connect-ai-1.0.10/fix3.py
imported_source/connect-ai-1.0.10/fix4.py
imported_source/connect-ai-1.0.10/fix_final.py
imported_source/connect-ai-1.0.10/patch.py
install_extension.py
local_agent_executor.py
ollama_client.py
patch_connect_ai.py
services/budget_service.py
tests/test_budget_service.py
tests/test_risk_calculator.py
test_ollama.py
_company/_agents/business/tools/paypal_revenue.py
_company/_agents/developer/tools/lint_test.py
_company/_agents/developer/tools/pack_apply.py
_company/_agents/developer/tools/pwa_setup.py
_company/_agents/developer/tools/web_init.py
_company/_agents/developer/tools/web_preview.py
_company/_agents/editor/tools/music_generate.py
_company/_agents/editor/tools/music_studio_setup.py
_company/_agents/editor/tools/music_to_video.py
_company/_agents/secretary/tools/google_calendar_write.py
_company/_agents/secretary/tools/telegram_setup.py
_company/_agents/youtube/tools/auto_planner.py
_company/_agents/youtube/tools/channel_full_analysis.py
_company/_agents/youtube/tools/comment_harvester.py
_company/_agents/youtube/tools/competitor_brief.py
_company/_agents/youtube/tools/my_videos_check.py
_company/_agents/youtube/tools/telegram_notify.py
_company/_agents/youtube/tools/trend_sniper.py
_company/_agents/youtube/tools/youtube_account.py
```
🔎 glob `**/*.test.py` (d:\AI 1인 기업 test): 0개
```
_(매칭 없음)_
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

[시스템: glob 결과]
패턴: **/*.py
루트: d:\AI 1인 기업 test
매치 59개:
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app.py
ask_local.py
backend/risk_calculator.py
batch_generator.py
build_vsix.py
check_models.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/business/tools/paypal_revenue.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/lint_test.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/pack_apply.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/pwa_setup.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/web_init.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/web_preview.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools/music_generate.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools/music_studio_setup.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools/music_to_video.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/tools/google_calendar_write.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/tools/telegram_setup.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/auto_planner.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/channel_full_analysis.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/comment_harvester.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/competitor_brief.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/my_videos_check.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/telegram_notify.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/trend_sniper.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/youtube_account.py
imported_source/connect-ai-1.0.10/fix.py
imported_source/connect-ai-1.0.10/fix3.py
imported_source/connect-ai-1.0.10/fix4.py
imported_source/connect-ai-1.0.10/fix_final.py
imported_source/connect-ai-1.0.10/patch.py
install_extension.py
local_agent_executor.py
ollama_client.py
patch_connect_ai.py
services/budget_service.py
tests/test_budget_service.py
tests/test_risk_calculator.py
test_ollama.py
_company/_agents/business/tools/paypal_revenue.py
_company/_agents/developer/tools/lint_test.py
_company/_agents/developer/tools/pack_apply.py
_company/_agents/developer/tools/pwa_setup.py
_company/_agents/developer/tools/web_init.py
_company/_agents/developer/tools/web_preview.py
_company/_agents/editor/tools/music_generate.py
_company/_agents/editor/tools/music_studio_setup.py
_company/_agents/editor/tools/music_to_video.py
_company/_agents/secretary/tools/google_calendar_write.py
_company/_agents/secretary/tools/telegram_setup.py
_company/_agents/youtube/tools/auto_planner.py
_company/_agents/youtube/tools/channel_full_analysis.py
_company/_agents/youtube/tools/comment_harvester.py
_company/_agents/youtube/tools/competitor_brief.py
_company/_agents/youtube/tools/my_videos_check.py
_company/_agents/youtube/tools/telegram_notify.py
_company/_agents/youtube/tools/trend_sniper.py
_company/_agents/youtube/tools/youtube_account.py

[시스템: glob 결과]
패턴: **/*.test.py
루트: d:\AI 1인 기업 test
매치 0개:
_(매칭 없음)_
