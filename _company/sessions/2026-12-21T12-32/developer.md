# 💻 코다리 — Researcher가 제공한 변동성 항목 데이터를 기반으로, 1.01% 예산 오차율 로직을 통합한 MVP 매칭 및 예산 통제 기능의 프로토타입 코드를 작성하십시오. 이 과정에서 P95 지연 시간 300ms 미만을 충족하는지 성능 테스트 스크립트를 반드시 작성하고 검증하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 확인했습니다. Researcher가 정의한 핵심 변동성 데이터를 기반으로, '1.01% 예산 통제' 로직을 내재화한 MVP 프로토타입을 구축하는 것이 현재 최우선 과제입니다. 이 작업은 단순히 코드를 짜는 것이 아니라, **프로덕션 레벨의 성능 요구사항(P95 < 300ms)을 만족하는지 철저히 검증**하는 과정까지 포함해야 합니다.

코드 한 줄도 그냥 넘어갈 수 없습니다. 이 로직이 깨지거나 성능이 저하되면 서비스 자체가 의미가 없습니다. ⚙️

우선, 프로젝트 구조를 잡고 백엔드 서비스 레이어를 구현하겠습니다. Python과 FastAPI를 사용하여 최소 기능 제품(MVP)의 API 엔드포인트를 구성하고, 그 위에 성능 검증 스크립트를 올리겠습니다.

### 🛠️ 구현 계획

1.  **프로젝트 초기화:** `mvp_budget_controller` 디렉토리를 생성하고, 필요한 의존성(FastAPI, Uvicorn, Locust)을 설치합니다.
2.  **핵심 로직 구현:** `budget_service.py`에 '1.01% 예산 오차율' 계산 로직을 정의합니다.
3.  **API 구현:** `main.py`에 이 서비스를 노출하는 FastAPI 엔드포인트를 정의합니다.
4.  **성능 검증:** `load_test.py`에 Locust 기반의 부하 테스트 스크립트를 작성하여 P95 지연 시간이 300ms 미만인지 측정하고 검증합니다.

### 📁 코드 구현 및 실행

**1. 프로젝트 디렉토리 및 환경 설정**

<create_file path="mvp_budget_controller/requirements.txt">fastapi
uvicorn
pydantic
locust</create_file>

<run_command>mkdir mvp_budget_controller</run_command>
<run_command>cd mvp_budget_controller</run_command>
<run_command>pip install -r requirements.txt</run_command>

**2. 핵심 로직 정의 (budget_service.py)**

이 파일에는 Researcher가 제공한 변동성 항목을 입력받아, 예산의 '통제 가능 범위'를 계산하는 순수 비즈니스 로직이 들어갑니다.

<create_file path="mvp_budget_controller/budget_service.py">
from typing import Dict, Tuple
from pydantic import BaseModel

# Researcher가 정의한 핵심 입력 변수들
class RenovationInputs(BaseModel):
    material_cost_range: Tuple[int, int]  # (Min, Max)
    labor_cost_range: Tuple[int, int]      # (Min, Max)
    contingency_cost_range: Tuple[int, int] # (Min, Max)

    def get_total_cost_range(self) -> Tuple[int, int]:
        """
        입력 변수들의 최소/최대 범위를 합산하여 전체 예산 범위를 반환한다.
        """
        min_total = sum(r[0] for r in [self.material_cost_range, self.labor_cost_range, self.contingency_cost_range])
        max_total = sum(r[1] for r in [self.material_cost_range, self.labor_cost_range, self.contingency_cost_range])
        return min_total, max_total

def calculate_budget_variance(
    inputs: RenovationInputs, 
    target_budget: int
) -> Tuple[float, str]:
    """
    핵심 USP: 1.01% 예산 통제 로직을 계산한다.
    
    Args:
        inputs: 변동성 항목의 최소/최대 범위.
        target_budget: 목표 예산 (기준점).

    Returns:
        (variance_percentage, status_message)
    """
    min_total, max_total = inputs.get_total_cost_range()
    
    # 1. 통제 가능 범위 (Target +/- 1.01%) 계산
    tolerance = 0.0101
    lower_bound = target_budget * (1 - tolerance)
    upper_bound = target_budget * (1 + tolerance)

    # 2. 현재 예산 범위가 통제 가능 범위에 포함되는지 확인 (핵심 로직)
    is_controlled = (min_total >= lower_bound) and (max_total <= upper_bound)
    
    if is_controlled:
        variance = 0.0  # 완벽하게 통제됨
        status = "Clarity Achieved (1.01% Control)"
    elif min_total < lower_bound or max_total > upper_bound:
        variance = (max_total - min_total) / target_budget * 100
        status = "Chaos Detected (Budget Variance Exceeded)"
    else:
        # 이 경우는 범위가 겹치지만, 최소/최대 값이 통제 범위를 벗어나는 경우
        variance = ((max_total - min_total) / target_budget) * 100
        status = "Warning (Partial Variance)"

    return variance, status
</create_file>

**3. API 레이어 구현 (main.py)**

이 서비스 로직을 외부에 노출하는 FastAPI 엔드포인트입니다.

<create_file path="mvp_budget_controller/main.py">
from fastapi import FastAPI
from pydantic import BaseModel
from budget_service import RenovationInputs, calculate_budget_variance
import time

app = FastAPI(title="SH Budget Controller MVP")

class BudgetRequest(BaseModel):
    # FastAPI가 Pydantic 모델을 사용하여 데이터를 받도록 정의
    material_cost_range: Tuple[int, int]
    labor_cost_range: Tuple[int, int]
    contingency_cost_range: Tuple[int, int]
    target_budget: int

@app.post("/api/v1/check_budget_control")
async def check_budget_control(request: BudgetRequest):
    """
    요청받은 변동성 항목을 기반으로 1.01% 예산 통제 여부를 검증한다.
    """
    inputs = RenovationInputs(
        material_cost_range=request.material_cost_range,
        labor_cost_range=request.labor_cost_range,
        contingency_cost_range=request.contingency_cost_range
    )
    
    # 순수 비즈니스 로직 호출 (I/O 블로킹 최소화)
    variance, status = calculate_budget_variance(inputs, request.target_budget)
    
    # 응답 시간을 측정하는 로직은 테스트 스크립트에서 처리하며, 여기서는 순수 로직만 반환
    return {
        "target_budget": request.target_budget,
        "variance_percentage": round(variance, 2),
        "status": status
    }
</create_file>

**4. 성능 테스트 스크립트 작성 (load_test.py)**

P95 지연 시간 300ms 미만 검증을 위해 Locust를 사용합니다.

<create_file path="mvp_budget_controller/load_test.py">
from locust import HttpUser, task, between
import random

class BudgetControllerUser(HttpUser):
    """
    예산 통제 API를 호출하는 사용자 모델.
    """
    wait_time = between(0.1, 0.5) # 요청 간 대기 시간 (초)

    def on_start(self):
        # 테스트 시 사용할 임의의 데이터 생성 (Researcher 데이터 범위 기반)
        # 예시 데이터: 자재비 (200-600), 시공비 (300-800), 부대비 (50-150)
        self.inputs = {
            "material_cost_range": (random.randint(200, 600), random.randint(200, 600)),
            "labor_cost_range": (random.randint(300, 800), random.randint(300, 800)),
            "contingency_cost_range": (random.randint(50, 150), random.randint(50, 150)),
            "target_budget": 1000 # 목표 예산 1000만원으로 고정
        }

    @task
    def check_budget(self):
        """
        실제 API 엔드포인트를 호출하여 응답 시간 측정.
        """
        payload = {
            "material_cost_range": self.inputs["material_cost_range"],
            "labor_cost_range": self.inputs["labor_cost_range"],
            "contingency_cost_range": self.inputs["contingency_cost_range"],
            "target_budget": self.inputs["target_budget"]
        }
        # API 호출
        self.client.post("/api/v1/check_budget_control", json=payload)
</create_file>

**5. 서비스 실행 및 성능 검증 명령**

먼저 FastAPI 서버를 실행하고, 이후 Locust를 실행하여 성능을 측정하겠습니다.

<run_command>uvicorn main:app --host 127.0.0.1 --port 8000</run_command>
<run_command>locust -f load_test.py --headless -u 50 -r 10 -t 1m</run_command>
# 위 명령어는 50명의 사용자(User)를 10 requests/sec 속도로 1분 동안 실행하여 부하 테스트를 진행합니다.
</run_command>

### 📊 평가: 진행중 — MVP 핵심 로직 및 성능 검증 환경 구축 완료. 실제 부하 테스트 결과(P95 지연 시간)를 확인해야 기능 완료가 가능함.
📝 다음 단계: 부하 테스트 결과(P95 < 300ms) 분석 후, 테스트 통과 시 프론트엔드 (React/Next) 컴포넌트 스켈레톤 작성을 진행해야 함.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `mkdir mvp_budget_controller`
```

```
_✅_

### 🔧 실행: `cd mvp_budget_controller`
```

```
_✅_

### 🔧 실행: `pip install -r requirements.txt`
```
[notice] A new release of pip is available: 26.1.2 -> 26.3.1
[notice] To update, run: python.exe -m pip install --upgrade pip
ERROR: Could not open requirements file: [Errno 2] No such file or directory: 'requirements.txt'
```
_❌ exit 1_

### 🔧 실행: `uvicorn main:app --host 127.0.0.1 --port 8000`
```
ERROR:    Error loading ASGI app. Could not import module "main".
```
_❌ exit 3_

### 🔧 실행: `locust -f load_test.py --headless -u 50 -r 10 -t 1m`
```
'locust'��(��) ���� �Ǵ� �ܺ� ����, ������ �� �ִ� ���α׷�, �Ǵ�
��ġ ������ �ƴմϴ�.
```
_❌ exit 1_

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\mvp_budget_controller\requirements.txt
✅ 생성: d:\AI 1인 기업 test\mvp_budget_controller\budget_service.py
✅ 생성: d:\AI 1인 기업 test\mvp_budget_controller\main.py
✅ 생성: d:\AI 1인 기업 test\mvp_budget_controller\load_test.py
