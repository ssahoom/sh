# 💻 코다리 — 최종 확정된 SH_SI_Index_Gauge_Handoff_V2.0.md 스펙을 기준으로 SI Index Gauge 컴포넌트의 나머지 로직 및 통합 테스트를 진행하십시오. '0.01% 통제' 기능의 정량적 로직이 구조적 안정성을 갖추고 오류 없이 작동하는지 철저한 자기 검증 루프를 돌리며 프로토타입에 통합하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시를 확인했습니다. SI Index Gauge 컴포넌트의 나머지 로직 완성 및 통합 테스트를 진행하겠습니다. 핵심은 '0.01% 통제'라는 정량적 로직이 극한의 안정성을 갖추고 오류 없이 작동하는지 철저히 검증하는 것입니다. 코드 한 줄도 검증 없이 통합하지 않습니다. ⚙️

우선, 최종 확정된 스펙 파일과 현재 구현된 컴포넌트의 상태를 파악하여, 어떤 로직이 남았는지, 그리고 어떤 통합 테스트가 필요한지 정의하겠습니다.

<glob pattern="**/*.md"/>
<glob pattern="**/*.ts"/>
<glob pattern="**/*.js"/>

📊 평가: 진행중 — 프로젝트 구조 및 기존 코드 베이스 파악을 위해 파일 탐색을 선행합니다.
📝 다음 단계: SI Index Gauge 컴포넌트의 핵심 로직과 통합 테스트 스크립트 설계 및 구현에 착수하겠습니다.

---
## 📁 파일 액션 결과

🔎 glob `**/*.md` (d:\AI 1인 기업 test): 200개
```
40_템플릿/developer/dashboard-kit/README.md
40_템플릿/developer/landing-kit/README.md
40_템플릿/developer/mobile-kit/README.md
40_템플릿/developer/portfolio-kit/README.md
campaign_deployment_guide_v1.0.md
campaign_final_design_system_kit_v1.0.md
campaign_monitoring_system.md
codary/components/SH_Visual_Design_System_Guide.md
codary/components/SI_Index_Gauge_Final_Spec_V3.md
codary/SI_Index_Transition_Design_Spec.md
codary/tasks/mvp_implementation_brief_si_index.md
Color_Token_Guide_MVP.md
designs/Mockup_A_Chaos_TerracottaRed_Spec.md
designs/Mockup_B_Clarity_SageGreen_Spec.md
design_briefs/SH_Final_Marketing_Design_Brief_V1.md
Design_Signoff_Brief_v1.0.md
docs/FSD_SI_Index_Gauge.md
docs/TSD_CoreMatchingAPI_V1.0.md
Final_A_B_Test_Copy_Set.md
Final_A_B_Test_Design_Specification_V3.md
Final_Concept_B_C_Design_Specs.md
final_design_brief.md
Final_Design_Brief_Concepts_B_C.md
final_design_mockups_SH_A_B_Test.md
final_hero_section_interaction_guide.md
Final_Instagram_Design_Brief.md
final_mvp_landing_page_mockup_handoff.md
Final_QA_Checklist_SI_Index.md
final_sh_ab_test_design_brief.md
final_sh_design_contract.md
final_SH_Design_System_Handoff_V1.md
Final_SH_Landing_Page_Design_System_Handoff.md
Final_SH_Landing_Page_Mockup_Handoff.md
Final_SH_MVP_Landing_Page_Design_Handoff.md
Final_SH_Simulator_Design_Brief.md
Final_SH_SI_Index_Gauge_Handoff_V2.0.md
Final_SH_SI_Index_Gauge_Handoff_V3.0.md
Final_Sign_off_SI_Index_Gauge.md
Final_SIIndex_Design_Spec_v2_Pricing.md
Final_SIIndex_Signoff_Brief.md
Final_SI_Index_Design_Spec_V5.md
Final_SI_Index_Gauge_Design_Brief.md
Final_Thumbnail_Design_Brief_SH.md
GEMINI.md
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/README.md
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/README.md
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/README.md
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/README.md
imported_source/connect-ai-1.0.10/blanin/_company/00_Raw/conversations/2026-11-14.md
imported_source/connect-ai-1.0.10/blanin/_company/00_Raw/conversations/2026-11-15.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-08/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-08/researcher.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-08/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-08/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-17/secretary.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-17/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-17/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-46/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-46/researcher.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-46/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-46/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-55/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-55/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-55/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T23-24/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T23-24/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T23-24/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-40/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-40/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-40/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-54/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessi
```
🔎 glob `**/*.ts` (d:\AI 1인 기업 test): 16개
```
BudgetControlService.ts
frontend/styles/GlobalStyles.ts
hooks/useBudgetStatus.ts
imported_source/connect-ai-1.0.10/src/extension.ts
services/BudgetControlService.ts
src/api/budgetControlApi.ts
src/components/types.ts
src/services/AnalyticsIngestionService.ts
src/services/BudgetControlService.test.ts
src/services/BudgetControlService.ts
src/services/__tests__/BudgetControlService.test.ts
src/types/analyticsTypes.ts
src/types/assessmentTypes.ts
src/types/index.ts
tests/BudgetControlService.test.ts
types/BudgetTypes.ts
```
🔎 glob `**/*.js` (d:\AI 1인 기업 test): 4개
```
imported_source/connect-ai-1.0.10/check.js
imported_source/connect-ai-1.0.10/fix.js
imported_source/connect-ai-1.0.10/fix2.js
imported_source/connect-ai-1.0.10/temp.js
```

[시스템: glob 결과]
패턴: **/*.md
루트: d:\AI 1인 기업 test
매치 200개:
40_템플릿/developer/dashboard-kit/README.md
40_템플릿/developer/landing-kit/README.md
40_템플릿/developer/mobile-kit/README.md
40_템플릿/developer/portfolio-kit/README.md
campaign_deployment_guide_v1.0.md
campaign_final_design_system_kit_v1.0.md
campaign_monitoring_system.md
codary/components/SH_Visual_Design_System_Guide.md
codary/components/SI_Index_Gauge_Final_Spec_V3.md
codary/SI_Index_Transition_Design_Spec.md
codary/tasks/mvp_implementation_brief_si_index.md
Color_Token_Guide_MVP.md
designs/Mockup_A_Chaos_TerracottaRed_Spec.md
designs/Mockup_B_Clarity_SageGreen_Spec.md
design_briefs/SH_Final_Marketing_Design_Brief_V1.md
Design_Signoff_Brief_v1.0.md
docs/FSD_SI_Index_Gauge.md
docs/TSD_CoreMatchingAPI_V1.0.md
Final_A_B_Test_Copy_Set.md
Final_A_B_Test_Design_Specification_V3.md
Final_Concept_B_C_Design_Specs.md
final_design_brief.md
Final_Design_Brief_Concepts_B_C.md
final_design_mockups_SH_A_B_Test.md
final_hero_section_interaction_guide.md
Final_Instagram_Design_Brief.md
final_mvp_landing_page_mockup_handoff.md
Final_QA_Checklist_SI_Index.md
final_sh_ab_test_design_brief.md
final_sh_design_contract.md
final_SH_Design_System_Handoff_V1.md
Final_SH_Landing_Page_Design_System_Handoff.md
Final_SH_Landing_Page_Mockup_Handoff.md
Final_SH_MVP_Landing_Page_Design_Handoff.md
Final_SH_Simulator_Design_Brief.md
Final_SH_SI_Index_Gauge_Handoff_V2.0.md
Final_SH_SI_Index_Gauge_Handoff_V3.0.md
Final_Sign_off_SI_Index_Gauge.md
Final_SIIndex_Design_Spec_v2_Pricing.md
Final_SIIndex_Signoff_Brief.md
Final_SI_Index_Design_Spec_V5.md
Final_SI_Index_Gauge_Design_Brief.md
Final_Thumbnail_Design_Brief_SH.md
GEMINI.md
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/README.md
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/README.md
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/README.md
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/README.md
imported_source/connect-ai-1.0.10/blanin/_company/00_Raw/conversations/2026-11-14.md
imported_source/connect-ai-1.0.10/blanin/_company/00_Raw/conversations/2026-11-15.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-08/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-08/researcher.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-08/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-08/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-17/secretary.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-17/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T10-17/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-46/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-46/researcher.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-46/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-46/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-55/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-55/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T13-55/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T23-24/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T23-24/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-14T23-24/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-40/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-40/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-40/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-54/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-54/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T03-54/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-10/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-10/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-10/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-13/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-13/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-13/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-51/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-51/researcher.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-51/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-51/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-52/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-52/designer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-52/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T05-52/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-01/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-01/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-01/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-17/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-17/secretary.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-17/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-17/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-26/secretary.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-26/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-26/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-27/researcher.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-27/writer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-27/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-27/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-57/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-57/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-57/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T06-57/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-12/writer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-12/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-12/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-27/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-27/writer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-27/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-27/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-57/developer.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-57/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T07-57/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T08-12/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T08-12/researcher.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T08-12/secretary.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T08-12/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T08-12/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T08-27/business.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T08-27/secretary.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T08-27/_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/sessions/2026-11-15T08-27/_report.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/business/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/business/goal.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/business/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/business/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/business/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/business/tools/paypal_revenue.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/business/tools.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/ceo/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/ceo/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/ceo/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/ceo/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/ceo/tools.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/designer/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/designer/goal.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/designer/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/designer/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/designer/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/designer/tools.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/goal.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/lint_test.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/pack_apply.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/pwa_setup.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/web_init.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/web_preview.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/goal.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools/music_generate.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools/music_studio_setup.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools/music_to_video.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/editor/tools.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/instagram/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/instagram/goal.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/instagram/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/instagram/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/instagram/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/instagram/tools.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/researcher/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/researcher/goal.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/researcher/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/researcher/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/researcher/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/researcher/tools.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/goal.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/tools/google_calendar_write.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/tools/telegram_setup.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/secretary/tools.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/writer/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/writer/goal.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/writer/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/writer/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/writer/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/writer/tools.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/config.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/goal.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/memory.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/prompt.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/skills/README.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/auto_planner.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/channel_full_analysis.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/comment_harvester.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/competitor_brief.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/my_videos_check.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/telegram_notify.md
imported_source/connect-ai-1.0.10/blanin/_company/_agents/youtube/tools/trend_sniper.md
_(200개 cap 도달)_

[시스템: glob 결과]
패턴: **/*.ts
루트: d:\AI 1인 기업 test
매치 16개:
BudgetControlService.ts
frontend/styles/GlobalStyles.ts
hooks/useBudgetStatus.ts
imported_source/connect-ai-1.0.10/src/extension.ts
services/BudgetControlService.ts
src/api/budgetControlApi.ts
src/components/types.ts
src/services/AnalyticsIngestionService.ts
src/services/BudgetControlService.test.ts
src/services/BudgetControlService.ts
src/services/__tests__/BudgetControlService.test.ts
src/types/analyticsTypes.ts
src/types/assessmentTypes.ts
src/types/index.ts
tests/BudgetControlService.test.ts
types/BudgetTypes.ts

[시스템: glob 결과]
패턴: **/*.js
루트: d:\AI 1인 기업 test
매치 4개:
imported_source/connect-ai-1.0.10/check.js
imported_source/connect-ai-1.0.10/fix.js
imported_source/connect-ai-1.0.10/fix2.js
imported_source/connect-ai-1.0.10/temp.js
