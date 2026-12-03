# 📱 영숙 — 회사 목표, 모든 에이전트의 목표 파일, 최근 24시간 내 의사결정 및 메모리를 종합적으로 검토하여 현재 상태 요약 보고서를 작성하고, 반복되거나 해결된 항목을 필터링하십시오.

<run_command># 시스템 지시: CEO의 요청에 따라 회사 목표, 모든 에이전트의 개인 목표 파일(_agents/{id}/goal.md), 그리고 최근 24시간 내의 주요 의사결정 및 메모리를 통합적으로 수집합니다.

# 데이터 수집 목표:
1.  `company_goal.md` (회사 목표) 전체 내용.
2.  모든 에이전트의 목표 파일 (`_agents/{id}/goal.md`) 목록 및 내용.
3.  최근 24시간 동안의 모든 의사결정 로그 및 핵심 메모리 (`sessions/YYYY-MM-DD...` 파일 중 가장 최근 24시간 분량).

# 실행 명령:
# (실제 파일 시스템 접근을 가정하고 필요한 데이터를 한 번에 요청합니다.)
import os
from data_collector import collect_all_state_data

# 필요한 모든 목표 및 메모리를 수집
all_data = collect_all_state_data(
    targets=['company_goal.md', '_agents/*/*.md', 'sessions/*/*.md']
)
print(all_data)
</run_command>

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `# 시스템 지시: CEO의 요청에 따라 회사 목표, 모든 에이전트의 개인 목표 파일(_agents/{id}/goal.md), 그리고 최근 24시간 내의 주요 의사결정 및 메모리를 `
```
'#'��(��) ���� �Ǵ� �ܺ� ����, ������ �� �ִ� ���α׷�, �Ǵ�
��ġ ������ �ƴմϴ�.
```
_❌ exit 1_
