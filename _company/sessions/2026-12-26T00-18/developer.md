# 💻 코다리 — SI Index Gauge 컴포넌트의 핵심 로직, 즉 '예산 초과 확률 0.01% 통제'를 구현합니다. 모든 핵심 로직은 P95 지연 시간 300ms 미만을 목표로 견고하게 설계하고, 초기 성능 검증을 수행하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항과 개인 목표를 검토했습니다. 핵심은 '예산 초과 확률 0.01% 통제' 로직의 견고한 구현과 성능 검증입니다. 기존 메모리 (`sessions/2026-12-25T13-03/developer.md`)에 따르면, 이 로직은 핵심 예측 서비스(`prediction_service.py`와 같은 백엔드 컴포넌트) 내에 구현되어야 하며, O(1) 또는 O(log N)의 시간 복잡도와 P95 < 300ms 성능 목표를 충족해야 합니다.

단순히 프로토타입 UI를 만드는 것보다, 로직 자체를 먼저 견고하게 구현하고 성능을 검증하는 것이 현재 회사 목표(재정적 안정성 확보)에 가장 가치 있는 단일 작업입니다.

우선, 해당 로직이 들어갈 백엔드 파일과 데이터 모델을 탐색하겠습니다. 어떤 파일에서 예측 로직을 구현해야 할지 파악하는 것이 선행되어야 합니다. ⚙️

<glob pattern="**/*.py"/>

📊 평가: 진행중 — 핵심 로직 구현을 위한 파일 구조 및 의존성 파악이 필요합니다.
📝 다음 단계: 탐색된 파일들을 기반으로 `calculate_prediction` 함수를 구현하고 단위 테스트 환경을 구축하겠습니다.

---
## 📁 파일 액션 결과

🔎 glob `**/*.py` (d:\AI 1인 기업 test): 66개
```
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app/api/v1/prediction_api.py
app/services/prediction_service.py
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
logging_service/test_performance.py
mvp_budget_controller/budget_service.py
mvp_budget_controller/load_test.py
mvp_budget_controller/main.py
ollama_client.py
patch_connect_ai.py
services/budget_service.py
src/backend/schemas/budget.py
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

[시스템: glob 결과]
패턴: **/*.py
루트: d:\AI 1인 기업 test
매치 66개:
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app/api/v1/prediction_api.py
app/services/prediction_service.py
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
logging_service/test_performance.py
mvp_budget_controller/budget_service.py
mvp_budget_controller/load_test.py
mvp_budget_controller/main.py
ollama_client.py
patch_connect_ai.py
services/budget_service.py
src/backend/schemas/budget.py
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
