# 💻 코다리 — SI Index API 명세를 기반으로 예산 시뮬레이터 MVP의 핵심 기능(Input/Output, 데이터 처리 로직)을 구현하고, 99% 정밀도 및 P95 응답 시간 300ms를 만족하는 자기 검증 루프(Self-Validation Loop)를 포함하여 코드를 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. SI Index API 명세를 기반으로 예산 시뮬레이터 MVP의 코어 로직을 구현하고, 99% 정밀도와 P95 응답 시간 300ms를 만족하는 자기 검증 루프를 포함하는 것은 MVP의 핵심 신뢰성입니다. 코드 한 줄도 테스트 없이 넘길 생각 없습니다. ⚙️

현재 메모리를 보니, FastAPI 백엔드에서 `calculate_si_index` 함수를 완성하고 성능 검증 루프를 돌린 상태(sessions/2027-01-01T17-52/developer.md)까지 진행된 것으로 보입니다. 따라서, 기존 코드를 철저히 검토하여 최종적인 API 엔드포인트 구조와 성능 검증 로직을 완성하는 방향으로 진행하겠습니다.

우선, 관련 FastAPI 코어 파일을 탐색하고 현재 상태를 확인하겠습니다.

<glob pattern="**/*.py"/>
<list_files path="**"/>

---
## 📁 파일 액션 결과

⚠️ 목록 실패: ** — 디렉토리가 존재하지 않습니다.
🔎 glob `**/*.py` (d:\AI 1인 기업 test): 92개
```
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app/api/v1/prediction_api.py
app/budget_controller.py
app/main.py
app/services/prediction_service.py
app.py
ask_local.py
backend/main.py
backend/risk_calculator.py
batch_generator.py
bcm.py
budget_controller.py
build_vsix.py
check_models.py
core/budget_risk_service.py
core_matching_api/api/v1/budget_risk.py
core_matching_api/main.py
core_matching_api/matching_service.py
core_matching_api/models.py
core_matching_api/services/budget_risk_service.py
core_matching_api/tests/test_budget_risk.py
core_matching_api/__init__.py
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
logging_service/test_performance.py
mvp_budget_controller/budget_service.py
mvp_budget_controller/load_test.py
mvp_budget_controller/main.py
mvp_landing_page/backend/main.py
mvp_landing_page/backend/si_logic.py
ollama_client.py
patch_connect_ai.py
services/budget_service.py
services/main.py
services/models/budget_schema.py
src/backend/schemas/budget.py
src/modules/budget_control_module.py
src/si_logic.py
tests/test_budget_control.py
tests/test_budget_risk_service.py
tests/test_budget_service.py
tests/test_matching_service.py
tests/test_risk_calculator.py
tests/test_si_logic.py
test_bcm.py
test_budget_controller.py
test_ollama.py
_company/_agents/business/tools/paypal_revenue.py
_company/_agents/developer/tools/landing-kit/api/main.py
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
_company/_agents/youtube/tools/c
```

[시스템: glob 결과]
패턴: **/*.py
루트: d:\AI 1인 기업 test
매치 92개:
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app/api/v1/prediction_api.py
app/budget_controller.py
app/main.py
app/services/prediction_service.py
app.py
ask_local.py
backend/main.py
backend/risk_calculator.py
batch_generator.py
bcm.py
budget_controller.py
build_vsix.py
check_models.py
core/budget_risk_service.py
core_matching_api/api/v1/budget_risk.py
core_matching_api/main.py
core_matching_api/matching_service.py
core_matching_api/models.py
core_matching_api/services/budget_risk_service.py
core_matching_api/tests/test_budget_risk.py
core_matching_api/__init__.py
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
logging_service/test_performance.py
mvp_budget_controller/budget_service.py
mvp_budget_controller/load_test.py
mvp_budget_controller/main.py
mvp_landing_page/backend/main.py
mvp_landing_page/backend/si_logic.py
ollama_client.py
patch_connect_ai.py
services/budget_service.py
services/main.py
services/models/budget_schema.py
src/backend/schemas/budget.py
src/modules/budget_control_module.py
src/si_logic.py
tests/test_budget_control.py
tests/test_budget_risk_service.py
tests/test_budget_service.py
tests/test_matching_service.py
tests/test_risk_calculator.py
tests/test_si_logic.py
test_bcm.py
test_budget_controller.py
test_ollama.py
_company/_agents/business/tools/paypal_revenue.py
_company/_agents/developer/tools/landing-kit/api/main.py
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
