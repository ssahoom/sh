# 💻 코다리 — Designer가 승인한 V3.0 명세서와 확보된 96개 파일 목록을 바탕으로, SI Index 계산 로직(`si_index_calculator.py` 등)의 코딩을 즉시 시작하십시오. 특히 예산 준수(99%)와 예산 초과(0.01%)의 경계 조건 로직을 완벽히 구현하고, P95 300ms 성능 목표를 충족하는 단위 테스트 케이스를 병행하여 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시 사항과 개인 목표(`sessions/2027-01-02T12-22/developer.md`)를 검토했습니다. 핵심은 SI Index 계산 로직의 구현이며, 단순 코딩이 아니라 P95 300ms 성능과 99% 정밀도라는 엄격한 제약 조건을 만족하는 **검증된** 코드를 만드는 것입니다.

코드를 작성하기 전에, 현재 프로젝트의 구조와 Designer가 승인한 V3.0 명세서, 그리고 관련 API 명세를 먼저 탐색하고 읽어서, 경계 조건 로직(99% $\to$ 0.01%)을 정확하게 구현할 수 있는 기반을 마련하겠습니다. 코드 한 줄도 검증 없이는 넘어가지 않습니다. ⚙️

우선, 프로젝트 내에 SI Index 계산 관련 파일이나 테스트 파일이 있는지 탐색해 보겠습니다.

<glob pattern="**/*si_index*.py"/>
<glob pattern="**/*test*.py"/>

📊 평가: 진행중 — 프로젝트 구조와 기존 구현체를 파악하는 탐색 단계가 필요합니다.
📝 다음 단계: 탐색된 파일 목록과 관련 명세서 파일을 분석하여 계산 로직 구현 계획을 수립합니다.

---
## 📁 파일 액션 결과

🔎 glob `**/*si_index*.py` (d:\AI 1인 기업 test): 4개
```
app/services/si_index_calculator.py
si_index_service.py
tests/test_si_index_calculator.py
test_si_index.py
```
🔎 glob `**/*test*.py` (d:\AI 1인 기업 test): 16개
```
core_matching_api/tests/test_budget_risk.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/lint_test.py
logging_service/test_performance.py
mvp_budget_controller/load_test.py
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
_company/_agents/developer/tools/lint_test.py
```

[시스템: glob 결과]
패턴: **/*si_index*.py
루트: d:\AI 1인 기업 test
매치 4개:
app/services/si_index_calculator.py
si_index_service.py
tests/test_si_index_calculator.py
test_si_index.py

[시스템: glob 결과]
패턴: **/*test*.py
루트: d:\AI 1인 기업 test
매치 16개:
core_matching_api/tests/test_budget_risk.py
imported_source/connect-ai-1.0.10/blanin/_company/_agents/developer/tools/lint_test.py
logging_service/test_performance.py
mvp_budget_controller/load_test.py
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
_company/_agents/developer/tools/lint_test.py
