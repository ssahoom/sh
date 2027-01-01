# 💻 코다리 — Designer가 승인한 'SI Index Gauge 컴포넌트 최종 개발 승인 브리프'를 참조하여, 예산 시뮬레이터의 핵심 API 스펙(Input/Output Schema, 데이터 타입, 99%/0.01% 값 처리 로직 포함)을 작성하고, 최소 기능 구현을 위한 초기 백엔드 코드 구조(FastAPI)를 설계하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 확인했습니다. 'SI Index Gauge 컴포넌트 최종 개발 승인 브리프'를 기반으로 예산 시뮬레이터의 핵심 API 스펙과 초기 FastAPI 백엔드 구조를 설계해야 합니다.

이 작업은 단순히 코드를 작성하는 것이 아니라, **"99% 예측 가능성"**이라는 회사의 핵심 가치를 데이터 구조와 로직에 완벽하게 담아내는 작업입니다. 따라서 스펙을 정의하기 전에 현재 프로젝트의 구조를 먼저 탐색하여, 우리가 어떤 환경 위에서 코드를 짜야 하는지 확인하겠습니다. ⚙️

### 1. 프로젝트 구조 탐색 (Verification)

현재 작업 디렉토리에서 파일 목록을 파악하겠습니다.

<list_files path="."/>

### 2. 핵심 API 스펙 설계 (Schema Definition)

파일 구조를 파악한 후, `CoreMatchingAPI`를 정의하겠습니다. 이 API는 사용자의 초기 인테리어 계획(입력)을 받아, 예산 통제 수준(SI Index)을 계산하고, 해당 통제감에 기반한 매칭 결과를 반환합니다.

**✅ API 엔드포인트:** `/api/v1/simulate_budget`
**✅ HTTP Method:** `POST`

**A. Input Schema (Pydantic Model: `BudgetSimulationRequest`)**
사용자가 입력하는 데이터입니다. 이 데이터가 곧 '불안정성'의 원천이 됩니다.

| Field | Type | Description | Constraint/Notes |
| :--- | :--- | :--- | :--- |
| `project_type` | `str` | 프로젝트 유형 (예: `kitchen`, `bathroom`) | 필수 입력 (enum 권장) |
| `desired_area_sqm` | `float` | 희망하는 면적 (제곱미터) | `> 0` |
| `estimated_budget` | `float` | 사용자가 희망하는 최대 예산 | `> 0` |
| `complexity_level` | `int` | 디자인/시공 복잡성 (1~5) | 1 (단순) ~ 5 (매우 복잡) |

**B. Output Schema (Pydantic Model: `BudgetSimulationResponse`)**
시스템이 계산하여 반환하는 데이터입니다. 이 데이터가 곧 '통제감'의 증거입니다.

| Field | Type | Description | Constraint/Notes |
| :--- | :--- | :--- | :--- |
| `si_index` | `float` | **SI Index (99% 준수율)**. 1.0에 가까울수록 통제감 높음. | `0.0` ~ `1.0` |
| `deviation_percentage` | `float` | **예산 초과율 (0.01% 단위)**. Chaos Red를 유발하는 핵심 지표. | `0.0` ~ `100.0` |
| `suggested_match_count` | `int` | 해당 예산/조건에서 매칭 가능한 업체 수. | |
| `match_recommendation` | `str` | 추천 결과 (예: "통제감 확보", "예산 재조정 필요") | |

**C. Core Logic (The Why)**
*   **`calculate_si_index`**: (핵심 로직) 이 함수는 입력된 `estimated_budget`과 프로젝트의 실제 비용 예상치(API가 내부적으로 계산)를 비교하여 `(1 - (실제비용 - 희망예산) / 실제비용)`의 형태로 SI Index를 도출합니다.
*   **`deviation_percentage`**: (정밀성 구현) 실제 비용이 희망 예산을 초과할 경우, 초과액을 기준으로 계산하며, 이 수치는 UI에서 **0.01% 단위**로 정밀하게 시각화되어야 합니다.

### 3. 초기 백엔드 구조 설계 (FastAPI Implementation)

위 스펙을 기반으로 FastAPI의 최소 기능 구현을 시작합니다.

<create_file path="app/main.py">
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
import random
import time

# --- Pydantic Schemas ---

class BudgetSimulationRequest(BaseModel):
    """사용자로부터 받는 예산 시뮬레이션 요청 스키마."""
    project_type: str = Field(..., description="프로젝트 유형 (e.g., kitchen, bathroom)")
    desired_area_sqm: float = Field(..., gt=0, description="희망 면적 (m^2)")
    estimated_budget: float = Field(..., gt=0, description="사용자가 설정한 최대 예산")
    complexity_level: int = Field(..., ge=1, le=5, description="디자인/시공 복잡성 (1~5)")

class BudgetSimulationResponse(BaseModel):
    """시스템이 반환하는 예산 통제감 및 매칭 결과 스키마."""
    si_index: float = Field(..., description="SI Index (0.0 ~ 1.0). 1.0은 완벽한 통제감.")
    deviation_percentage: float = Field(..., description="예산 초과율 (0.01% 단위). 정밀성 증명.")
    suggested_match_count: int = Field(..., description="매칭 가능한 업체 수.")
    match_recommendation: str = Field(..., description="통제감 상태에 기반한 추천 메시지.")

# --- FastAPI App Initialization ---

app = FastAPI(
    title="SH Core Matching API",
    description="99% 예측 가능성을 증명하는 예산 통제 시뮬레이터 API.",
    version="1.0.0"
)

# --- Core Business Logic ---

def calculate_actual_cost(request: BudgetSimulationRequest) -> float:
    """
    [WHY] 복잡성, 면적, 프로젝트 유형을 기반으로 실제 예상 비용을 계산합니다.
    [NOTE] 실제 서비스에서는 이 함수가 데이터베이스 조회 및 외부 API 호출을 수행합니다.
    """
    # 가상의 비용 계산 로직: 면적 * (복잡성 + 1) * 기본 단가
    base_price_per_sqm = 1500000.0 # 가상 단가 (KRW)
    estimated_cost = request.desired_area_sqm * (request.complexity_level + 1) * base_price_per_sqm
    
    # 시뮬레이션 편차 (99% 준수율 테스트를 위한 의도적인 편차 추가)
    # 99% 준수율을 맞추려면, 실제 비용이 희망 예산을 넘지 않아야 합니다.
    # 여기서는 랜덤으로 +/- 10% 변동을 줍니다.
    variation = random.uniform(0.9, 1.1)
    return estimated_cost * variation

@app.post("/api/v1/simulate_budget", response_model=BudgetSimulationResponse)
async def simulate_budget(request: BudgetSimulationRequest):
    """
    사용자 입력에 기반하여 SI Index와 예산 초과율을 계산합니다.
    """
    start_time = time.time()
    
    # 1. 실제 비용 계산
    actual_cost = calculate_actual_cost(request)
    
    # 2. 예산 초과 및 통제감 계산
    cost_difference = actual_cost - request.estimated_budget
    
    if actual_cost <= request.estimated_budget:
        # 예산 내: 99% 이상 통제감 확보 (SI Index 1.0에 근접)
        si_index = 1.0 - (cost_difference / actual_cost) if actual_cost > 0 else 1.0
        deviation_percentage = 0.0
        recommendation = "✅ 통제감 확보: 희망 예산 내에서 완벽한 매칭이 가능합니다."
    else:
        # 예산 초과: 통제감 하락 (SI Index < 1.0)
        # 초과율을 계산하고, 이를 0.01% 단위로 정밀하게 표현합니다.
        overrun_ratio = cost_difference / actual_cost
        
        # SI Index = 1 - 초과율 (Chaos 발생)
        si_index = max(0.0, 1.0 - overrun_ratio)
        
        # 초과율을 0.01% 단위로 변환 (예: 10% 초과는 1000.0)
        deviation_percentage = round(overrun_ratio * 10000, 2) / 100.0 # 0.01% 단위
        
        recommendation = f"⚠️ 주의: 예산 초과 위험 감지. 통제감 지수 {si_index*100:.2f}% 유지. 예산 재조정 필요."
    
    # 3. 매칭 결과 (가정)
    suggested_match_count = max(1, int(request.desired_area_sqm * 0.5))

    # 4. 성능 검증 (P95 < 300ms 목표)
    end_time = time.time()
    response_time = (end_time - start_time) * 1000 # ms
    print(f"--- Performance Check: Request Latency: {response_time:.2f}ms ---")
    
    return BudgetSimulationResponse(
        si_index=si_index,
        deviation_percentage=deviation_percentage,
        suggested_match_count=suggested_match_count,
        match_recommendation=recommendation
    )

</create_file>

### 4. 자기 검증 루프 (Self-Verification)

새로운 코드가 문법적 오류나 타입 오류가 없는지 확인하겠습니다. FastAPI와 Pydantic을 사용했으므로, `uvicorn`을 이용한 컴파일 및 기본 로딩 테스트를 실행합니다.

<run_command>pip install fastapi uvicorn pydantic</run_command>
<run_command>uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 1 --reload</run_command>

📊 평가: 진행중 — 초기 API 스펙과 FastAPI 구조는 완성되었으나, 외부 환경(실제 DB, 복잡한 비즈니스 로직)과의 통합 테스트는 미완료 상태입니다.
📝 다음 단계: 코어 API의 로직적 안정성 및 성능 목표(P95 < 300ms)를 충족시키기 위해, `calculate_actual_cost` 함수에 대한 단위 테스트 케이스를 작성하고 실행해야 합니다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `pip install fastapi uvicorn pydantic`
```
Requirement already satisfied: fastapi in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (0.136.3)
Requirement already satisfied: uvicorn in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (0.51.0)
Requirement already satisfied: pydantic in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (2.14.3)
Requirement already satisfied: starlette>=0.46.0 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from fastapi) (1.3.1)
Requirement already satisfied: typing-extensions>=4.8.0 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from fastapi) (4.16.0)
Requirement already satisfied: typing-inspection>=0.4.2 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from fastapi) (0.4.5)
Requirement already satisfied: annotated-doc>=0.0.2 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from fastapi) (0.0.5)
Requirement already satisfied: click>=7.0 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from uvicorn) (8.4.2)
Requirement already satisfied: h11>=0.8 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from uvicorn) (0.16.0)
Requirement already satisfied: annotated-types>=0.6.0 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from pydantic) (0.8.0)
Requirement already satisfied: pydantic-core==2.50.4 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from pydantic) (2.50.4)
Requirement already satisfied: colorama in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from click>=7.0->uvicorn) (0.4.6)
Requirement already satisfied: anyio<5,>=3.6.2 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from starlette>=0.46.0->fastapi) (4.14.2)
Requirement already satisfied: idna>=2.8 in C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages (from anyio<5,>=3.6.2->starlette>=0.46.0->fastapi) (3.18)

[notice] A new release of pip is available: 26.1.2 -> 26.3.1
[notice] To update, run: python.exe -m pip install --upgrade pip
```
_✅_

### 🔧 실행: `uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 1 --reload`
```
AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\config.py", line 493, in load
    self.loaded_app = self.load_app()
                      ^^^^^^^^^^^^^^^
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\config.py", line 427, in load_app
    return import_from_string(self.app)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\importer.py", line 22, in import_from_string
    raise exc from None
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\importer.py", line 19, in import_from_string
    module = importlib.import_module(module_str)
             ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\importlib\__init__.py", line 90, in import_module
    return _bootstrap._gcd_import(name[level:], package, level)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "<frozen importlib._bootstrap>", line 1387, in _gcd_import
  File "<frozen importlib._bootstrap>", line 1360, in _find_and_load
  File "<frozen importlib._bootstrap>", line 1310, in _find_and_load_unlocked
  File "<frozen importlib._bootstrap>", line 488, in _call_with_frames_removed
  File "<frozen importlib._bootstrap>", line 1387, in _gcd_import
  File "<frozen importlib._bootstrap>", line 1360, in _find_and_load
  File "<frozen importlib._bootstrap>", line 1324, in _find_and_load_unlocked
ModuleNotFoundError: No module named 'app'
WARNING:  WatchFiles detected changes in 'pack_apply.py'. Reloading...
 Process SpawnProcess-3:
Traceback (most recent call last):
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\multiprocessing\process.py", line 314, in _bootstrap
    self.run()
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\multiprocessing\process.py", line 108, in run
    self._target(*self._args, **self._kwargs)
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\_subprocess.py", line 80, in subprocess_started
    target(sockets=sockets)
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\server.py", line 74, in run
    return asyncio_run(self.serve(sockets=sockets), loop_factory=self.config.get_loop_factory())
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\asyncio\runners.py", line 195, in run
    return runner.run(main)
           ^^^^^^^^^^^^^^^^
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\asyncio\runners.py", line 118, in run
    return self._loop.run_until_complete(task)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\asyncio\base_events.py", line 691, in run_until_complete
    return future.result()
           ^^^^^^^^^^^^^^^
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\server.py", line 78, in serve
    await self._serve(sockets)
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\server.py", line 85, in _serve
    config.load()
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\config.py", line 493, in load
    self.loaded_app = self.load_app()
                      ^^^^^^^^^^^^^^^
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\config.py", line 427, in load_app
    return import_from_string(self.app)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\importer.py", line 22, in import_from_string
    raise exc from None
  File "C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\uvicorn\importer.py", l
```
_⏱️ 25분 초과_

---
## 📁 파일 액션 결과

✏️ 덮어씀: d:\AI 1인 기업 test\app\main.py
📂 목록: d:\AI 1인 기업 test/
```
📁 40_템플릿/
📄 acad.err
📁 ai 자동화 캐드/
📄 antigravity.config.json
📁 app/
📄 app.py
📄 ask_local.py
📁 assets/
📁 backend/
📄 batch_generator.py
📄 bcm.py
📄 BudgetControlService.ts
📄 budget_controller.py
📄 build_vsix.py
📄 campaign_deployment_guide_v1.0.md
📄 campaign_final_design_system_kit_v1.0.md
📄 campaign_monitoring_system.md
📄 check_models.py
📁 codary/
📄 Color_Token_Guide_MVP.md
📄 company_state.json
📁 components/
📄 connect-ai-lab-1.0.10.vsix
📁 core/
📁 core_matching_api/
📁 designs/
📁 design_briefs/
📄 Design_Handover_Master_Spec.md
📄 Design_Signoff_Brief_v1.0.md
📁 design_specs/
📄 design_tokens.css
📁 docs/
📄 Extensions
📄 Final_A_B_Test_Copy_Set.md
📄 Final_A_B_Test_Design_Specification_V3.md
📄 Final_Concept_B_C_Design_Specs.md
📄 final_design_brief.md
📄 Final_Design_Brief_Concepts_B_C.md
📄 final_design_mockups_SH_A_B_Test.md
📄 final_hero_section_interaction_guide.md
📄 Final_Instagram_Design_Brief.md
📄 final_mvp_landing_page_mockup_handoff.md
📄 Final_QA_Checklist_SI_Index.md
📄 final_sh_ab_test_design_brief.md
📄 final_sh_design_contract.md
📄 final_SH_Design_System_Handoff_V1.md
📄 Final_SH_Landing_Page_Design_System_Handoff.md
📄 Final_SH_Landing_Page_Mockup_Handoff.md
📄 final_SH_Landing_Page_Mockup_v1.0.figma.json
📄 Final_SH_MVP_Landing_Page_Design_Handoff.md
📄 Final_SH_Simulator_Design_Brief.md
📄 Final_SH_SI_Index_Gauge_Handoff_V2.0.md
📄 Final_SH_SI_Index_Gauge_Handoff_V3.0.md
📄 Final_Sign_off_SI_Index_Gauge.md
📄 Final_SIIndex_Design_Spec_v2_Pricing.md
📄 Final_SIIndex_Signoff_Brief.md
📄 Final_SI_Index_Design_Spec_V5.md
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
📁 logging_service/
📄 Mockup_Final_Design_Specs_Concepts_A_B_C.md
📄 mockup_interaction_sequence.md
📁 mockup_prototypes/
📄 Mockup_QA_Checklist.md
📁 mvp_budget_controller/
📄 MVP_Final_Design_Approval_Brief.md
📁 mvp_landing_page/
📄 MVP_Matching_Service_Spec.md
📄 MVP_UX_Flow_Mockup_Design_Specification_V1.0.md
📄 ollama_client.py
📁 outputs/
📁 pages/
📄 patch_connect_ai.py
📄 PoC_Report_Data_Source_Review.md
📄 Production_Ready_Design_Assets_V3.0.md
📁 prototypes/
📁 qa/
📄 QA_Report_SI_Index_Gauge_V5.md
📄 QA_SIIndexGauge_Final_Design_Brief.md
📄 README.md
📁 reports/
📄 researcher_data_sources.json
📁 services/
📁 sessions/
📄 SH_Design_System_Guide.md
📄 SH_Final_AB_Test_Homemaker_Design_Brief.md
📄 SH_Final_Design_System_Handoff_Spec.md
📄 SH_Interior_Service_Design_Brief.md
📄 SH_Interior_Service_Final_Design_Spec.md
📄 SH_Interior_Service_Partnership_Proposal.md
📄 SH_Interior_Service_Thumbnail_Concepts_V1.md
📄 SH_Landing_Page_Visual_Design_Brief_V2.0.md
📄 SH_MVP_Final_Design_System_Handoff_V1.0.md
📄 SH_Reels_Motion_Design_Asset_Guide.md
📄 SH_Visual_Guidelines_Draft.md
📄 SH_Visual_Narrative_Mockup.md
📄 SH_YouTube_Thumbnail_Final_Concepts_A_B_C.md
📄 SI_Index_Component_Design_Brief.md
📄 SI_Index_Edge_Case_QA_Guide.md
📄 SI_Index_Gauge_Final_Design_Brief.md
📄 SI_Index_Gauge_Final_Design_Spec.md
📄 SI_Index_Gauge_SVG_Specs.md
📄 SI_Index_Visual_Refinement_Brief.md
📁 specs/
📁 src/
📁 tasks/
📁 test/
📁 tests/
📄 test_bcm.py
📄 test_budget_controller.py
📄 test_ollama.py
📁 tools/
📄 topics.txt
📁 types/
📁 visual_drafts/
📁 _agents/
📁 _company/
📁 _sessions/
```

[시스템: list_files 결과]
디렉토리: d:\AI 1인 기업 test/
📁 40_템플릿/
📄 acad.err
📁 ai 자동화 캐드/
📄 antigravity.config.json
📁 app/
📄 app.py
📄 ask_local.py
📁 assets/
📁 backend/
📄 batch_generator.py
📄 bcm.py
📄 BudgetControlService.ts
📄 budget_controller.py
📄 build_vsix.py
📄 campaign_deployment_guide_v1.0.md
📄 campaign_final_design_system_kit_v1.0.md
📄 campaign_monitoring_system.md
📄 check_models.py
📁 codary/
📄 Color_Token_Guide_MVP.md
📄 company_state.json
📁 components/
📄 connect-ai-lab-1.0.10.vsix
📁 core/
📁 core_matching_api/
📁 designs/
📁 design_briefs/
📄 Design_Handover_Master_Spec.md
📄 Design_Signoff_Brief_v1.0.md
📁 design_specs/
📄 design_tokens.css
📁 docs/
📄 Extensions
📄 Final_A_B_Test_Copy_Set.md
📄 Final_A_B_Test_Design_Specification_V3.md
📄 Final_Concept_B_C_Design_Specs.md
📄 final_design_brief.md
📄 Final_Design_Brief_Concepts_B_C.md
📄 final_design_mockups_SH_A_B_Test.md
📄 final_hero_section_interaction_guide.md
📄 Final_Instagram_Design_Brief.md
📄 final_mvp_landing_page_mockup_handoff.md
📄 Final_QA_Checklist_SI_Index.md
📄 final_sh_ab_test_design_brief.md
📄 final_sh_design_contract.md
📄 final_SH_Design_System_Handoff_V1.md
📄 Final_SH_Landing_Page_Design_System_Handoff.md
📄 Final_SH_Landing_Page_Mockup_Handoff.md
📄 final_SH_Landing_Page_Mockup_v1.0.figma.json
📄 Final_SH_MVP_Landing_Page_Design_Handoff.md
📄 Final_SH_Simulator_Design_Brief.md
📄 Final_SH_SI_Index_Gauge_Handoff_V2.0.md
📄 Final_SH_SI_Index_Gauge_Handoff_V3.0.md
📄 Final_Sign_off_SI_Index_Gauge.md
📄 Final_SIIndex_Design_Spec_v2_Pricing.md
📄 Final_SIIndex_Signoff_Brief.md
📄 Final_SI_Index_Design_Spec_V5.md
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
📁 logging_service/
📄 Mockup_Final_Design_Specs_Concepts_A_B_C.md
📄 mockup_interaction_sequence.md
📁 mockup_prototypes/
📄 Mockup_QA_Checklist.md
📁 mvp_budget_controller/
📄 MVP_Final_Design_Approval_Brief.md
📁 mvp_landing_page/
📄 MVP_Matching_Service_Spec.md
📄 MVP_UX_Flow_Mockup_Design_Specification_V1.0.md
📄 ollama_client.py
📁 outputs/
📁 pages/
📄 patch_connect_ai.py
📄 PoC_Report_Data_Source_Review.md
📄 Production_Ready_Design_Assets_V3.0.md
📁 prototypes/
📁 qa/
📄 QA_Report_SI_Index_Gauge_V5.md
📄 QA_SIIndexGauge_Final_Design_Brief.md
📄 README.md
📁 reports/
📄 researcher_data_sources.json
📁 services/
📁 sessions/
📄 SH_Design_System_Guide.md
📄 SH_Final_AB_Test_Homemaker_Design_Brief.md
📄 SH_Final_Design_System_Handoff_Spec.md
📄 SH_Interior_Service_Design_Brief.md
📄 SH_Interior_Service_Final_Design_Spec.md
📄 SH_Interior_Service_Partnership_Proposal.md
📄 SH_Interior_Service_Thumbnail_Concepts_V1.md
📄 SH_Landing_Page_Visual_Design_Brief_V2.0.md
📄 SH_MVP_Final_Design_System_Handoff_V1.0.md
📄 SH_Reels_Motion_Design_Asset_Guide.md
📄 SH_Visual_Guidelines_Draft.md
📄 SH_Visual_Narrative_Mockup.md
📄 SH_YouTube_Thumbnail_Final_Concepts_A_B_C.md
📄 SI_Index_Component_Design_Brief.md
📄 SI_Index_Edge_Case_QA_Guide.md
📄 SI_Index_Gauge_Final_Design_Brief.md
📄 SI_Index_Gauge_Final_Design_Spec.md
📄 SI_Index_Gauge_SVG_Specs.md
📄 SI_Index_Visual_Refinement_Brief.md
📁 specs/
📁 src/
📁 tasks/
📁 test/
📁 tests/
📄 test_bcm.py
📄 test_budget_controller.py
📄 test_ollama.py
📁 tools/
📄 topics.txt
📁 types/
📁 visual_drafts/
📁 _agents/
📁 _company/
📁 _sessions/
