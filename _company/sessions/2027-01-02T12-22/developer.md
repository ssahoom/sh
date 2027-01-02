# 💻 코다리 — Designer가 승인한 SI Index Gauge의 시각적 명세서를 검토하고, P95 300ms 성능 및 99% 정밀도 목표에 맞춰 경계 조건 로직(99% $	o$ 0.01%)이 완벽하게 구현될 수 있도록 코드 및 테스트 케이스를 설계 및 검증하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시를 확인했습니다. Designer가 승인한 'Emotional Design Spec'은 단순한 시각적 구현을 넘어, 시스템이 재정적 불안을 어떻게 '통제된 정밀함'으로 인식할 것인가에 대한 핵심적인 비즈니스 로직입니다. P95 300ms와 99% 정밀도라는 엄격한 품질 관문 하에서, 경계 조건(99% $\leftrightarrow$ 0.01%)의 로직을 완벽히 구현하고 검증하는 것이 현재 가장 가치 있는 단일 작업입니다.

코드 한 줄도 그냥 넘어갈 수 없습니다. 경계 조건 로직이 꼬이면 시스템 무결성(SI Index) 자체가 무너지기 때문입니다.

우선, 기존 프로젝트 구조를 탐색하여 SI Index 계산 로직이 정의된 FastAPI 백엔드 파일의 위치를 파악하겠습니다.

<glob pattern="**/*.py"/>

📊 평가: 진행중 — 핵심 로직 파일 탐색을 통해 코드 구현 및 테스트를 시작할 예정입니다.
📝 다음 단계: SI Index 계산 로직 파일이 발견되면, 해당 파일을 읽고 경계 조건 로직을 설계 및 구현하겠습니다.

---
## 📁 파일 액션 결과

🔎 glob `**/*.py` (d:\AI 1인 기업 test): 96개
```
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app/api/v1/prediction_api.py
app/budget_controller.py
app/main.py
app/services/prediction_service.py
app/services/si_index_calculator.py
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
si_index_service.py
src/backend/schemas/budget.py
src/modules/budget_control_module.py
src/si_logic.py
tests/test_budget_control.py
tests/test_budget_risk_service.py
tests/test_budget_service.py
tests/test_matching_service.py
tests/test_risk_calculator.py
tests/test_si_index_calculator.py
tests/test_si_logic.py
test_bcm.py
test_budget_controller.py
test_ollama.py
test_si_index.py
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
_company/_agents/youtube/tools/ch
```

[시스템: glob 결과]
패턴: **/*.py
루트: d:\AI 1인 기업 test
매치 96개:
.agents/plugins/cad-mcp/server.py
.agents/plugins/ollama-bridge/server.py
app/api/v1/prediction_api.py
app/budget_controller.py
app/main.py
app/services/prediction_service.py
app/services/si_index_calculator.py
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
si_index_service.py
src/backend/schemas/budget.py
src/modules/budget_control_module.py
src/si_logic.py
tests/test_budget_control.py
tests/test_budget_risk_service.py
tests/test_budget_service.py
tests/test_matching_service.py
tests/test_risk_calculator.py
tests/test_si_index_calculator.py
tests/test_si_logic.py
test_bcm.py
test_budget_controller.py
test_ollama.py
test_si_index.py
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
