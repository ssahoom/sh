# 💻 코다리 — Designer가 제작할 목업 및 최종 스펙을 검토하고, 해당 프로토타입을 기반으로 실제 구현 시 필요한 기술 스택, API 연동 지점, 그리고 초기 컴포넌트 단위의 상세 개발 범위(Scope of Work)를 선제적으로 정의하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시를 명확히 이해했습니다. Designer가 확정한 결제/온보딩 플로우는 '0.01% 예산 통제'라는 핵심 가치를 시각적으로 구현하는 것에 모든 것이 달려 있습니다. 따라서, 이 가치를 뒷받침하는 기술적 기반, 즉 SI Index Gauge의 핵심 로직을 가장 먼저 견고하게 만드는 것이 최우선 과제입니다.

이전에 계획했던 대로, 핵심 목표인 'Clarity Score 99.9%'를 구현하기 위해 표준편차(Std Dev)와 CDR\_Ratio를 활용하여 단일 지표(Clarity Score)로 매핑하는 함수 $F(\text{Data}) \to \text{ClarityScore}$를 설계하고, 이를 `GET /api/v1/budget_risk` 엔드포인트에 통합하는 작업을 진행하겠습니다. 이는 프론트엔드 컴포넌트 구현 이전에 시스템의 가장 중요한 논리적 안정성을 확보하는 작업입니다. ⚙️

### 🛠️ 기술 스택 및 아키텍처 정의

**1. 기술 스택:**
*   **Backend:** Python (FastAPI) - 고성능 API 구현 및 수학적 로직 처리.
*   **Testing:** Pytest - 극한값 및 경계값 단위 테스트에 집중.
*   **Domain:** Risk/Budget Control.

**2. API 통합 지점:**
*   **Endpoint:** `GET /api/v1/budget_risk`
*   **Input:** `{"std_dev": float, "cdr_ratio": float, "max_allowable_variance": float}`
*   **Output:** `{"clarity_score": float, "is_compliant": bool, "message": string}`
*   **Performance Target:** P95 < 300ms.

### 🏗️ 상세 개발 범위 (Scope of Work)

| Scope ID | 작업 항목 | 목표 | 검증 방법 |
| :--- | :--- | :--- | :--- |
| **SOW-01** | **Clarity Score 함수 설계/구현** | $F(\text{Data}) = \text{ClarityScore}$ 함수 구현. 특히 0.01% 통제 기준을 만족하는 논리적 가중치 및 매핑 로직 확립. | 코드 리뷰 및 내부 주석(WHY) 검증. |
| **SOW-02** | **경계값 테스트 케이스 설계** | 0.01% 예산 초과 경계값 (Boundary Value)에 대한 극한값 및 예외 처리 테스트 케이스 설계. | Pytest 케이스 정의. |
| **SOW-03** | **API 엔드포인트 통합** | FastAPI를 사용하여 `GET /api/v1/budget_risk` 엔드포인트를 정의하고 SOW-01 로직을 연결. | `python -m py_compile` (컴파일 가능성 검증). |
| **SOW-04** | **단위 테스트 실행** | SOW-02에서 설계한 테스트 케이스를 실행하여 시스템의 안정성을 검증. | `pytest` 실행 및 실패 시 자동 수정. |

### 💻 구현 단계 실행

먼저 기존 프로젝트 구조를 탐색하여, API 로직 및 테스트 파일이 위치할 적절한 디렉토리와 파일명을 확인하겠습니다.

<glob pattern="**/*.py"/>


---
## 📁 파일 액션 결과

🔎 glob `**/*.py` (d:\AI 1인 기업 test): 82개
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
core/budget_risk_service.py
core_matching_api/api/v1/budget_risk.py
core_matching_api/services/budget_risk_service.py
core_matching_api/tests/test_budget_risk.py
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
tests/test_budget_risk_service.py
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
매치 82개:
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
core/budget_risk_service.py
core_matching_api/api/v1/budget_risk.py
core_matching_api/services/budget_risk_service.py
core_matching_api/tests/test_budget_risk.py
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
tests/test_budget_risk_service.py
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
