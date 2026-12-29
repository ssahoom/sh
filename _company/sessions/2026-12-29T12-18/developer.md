# 💻 코다리 — 최근 논의된 Standard Deviation 및 CDR_Ratio 로직을 반영하여 Core Matching API의 데이터 스키마와 핵심 로직을 재검토하고, 데이터 정합성을 확보하는 단위 테스트를 우선적으로 진행하십시오. 구조적 안정성 확보를 최우선 원칙으로 삼고, MVP 조기 제공을 위한 핵심 기능 구현을 완료하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 검토했습니다. Standard Deviation과 CDR_Ratio를 활용한 Core Matching API의 데이터 정합성 확보 및 단위 테스트 최우선 진행. 구조적 안정성 확보는 타협할 수 없는 원칙입니다. ⚙️

현재 메모리를 보면, 이미 `predicted_budget_deviation_risk` 구현 및 초기 API 프로토타입(P95 < 300ms 목표)이 진행된 상태입니다. 따라서 단순히 코드를 추가하는 것이 아니라, **기존 로직과 스키마가 새로운 통계적 요구사항(Std Dev, CDR_Ratio)을 완벽하게 수용하는지 검증하고, 그 검증 과정 자체를 단위 테스트로 입증**하는 것이 가장 가치 높은 단일 작업입니다.

구조적 안정성을 확보하기 위해, 먼저 API와 데이터베이스 관련 핵심 코드가 어디에 위치하는지, 그리고 기존 테스트 케이스가 어떤 구조로 되어 있는지 탐색부터 진행하겠습니다. 🔍

<glob pattern="**/*.py" />

📊 평가: 진행중 — 기존 API 구현 상태와 테스트 코드를 파악해야 재검토 및 단위 테스트를 시작할 수 있습니다.
📝 다음 단계: 코드 탐색 결과를 바탕으로 데이터 스키마 및 로직 검증을 위한 Unit Test 파일 구조를 설계하고 필요한 스키마 변경을 적용하겠습니다.

---
## 📁 파일 액션 결과

🔎 glob `**/*.py` (d:\AI 1인 기업 test): 77개
```
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app/api/v1/prediction_api.py
app/budget_controller.py
app/main.py
app/services/prediction_service.py
app.py
ask_local.py
backend/risk_calculator.py
batch_generator.py
budget_controller.py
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
src/si_logic.py
tests/test_budget_service.py
tests/test_risk_calculator.py
tests/test_si_logic.py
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
```

[시스템: glob 결과]
패턴: **/*.py
루트: d:\AI 1인 기업 test
매치 77개:
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app/api/v1/prediction_api.py
app/budget_controller.py
app/main.py
app/services/prediction_service.py
app.py
ask_local.py
backend/risk_calculator.py
batch_generator.py
budget_controller.py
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
src/si_logic.py
tests/test_budget_service.py
tests/test_risk_calculator.py
tests/test_si_logic.py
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
