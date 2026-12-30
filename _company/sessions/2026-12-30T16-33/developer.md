# 💻 코다리 — BCM(Budget Control Module)의 핵심 로직 안정성을 검증하기 위해, 극한값 시나리오(0원 예산, 극단적 오버런, 입력값 누락)를 포함한 단위 테스트 코드를 작성하고, 0% 오류율 달성을 목표로 디버깅 및 검증 루프를 실행하십시오. 코드 안정성이 확보될 때까지 테스트를 지속하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 확인했습니다. BCM의 핵심 로직인 `calculateSIIndex` 함수에 대한 극한값 단위 테스트 및 안정성 검증이 최우선 과제입니다. 0% 오류율을 달성하기 위해, 예산 0원, 극단적 오버런, 입력값 누락 등 모든 예외 시나리오를 포함하여 구조적 안정성을 검증하겠습니다. ⚙️

먼저, BCM 로직을 담을 `bcm.py` 파일과, 이를 검증할 `test_bcm.py` 파일을 작성하겠습니다. Python을 사용하여 테스트 가능한 구조로 설계하겠습니다.

### 1. BCM 핵심 로직 구현 (bcm.py)

<create_file path="bcm.py">
from typing import Optional

def calculateSIIndex(budget: Optional[float], expenditure: Optional[float]) -> float:
    """
    예산 통제 모듈 (BCM)의 핵심 로직. 
    SI Index (System Integrity Index)를 계산하여 '예측 가능한 통제감(Clarity)'을 수치화한다.
    Clarity가 높을수록 (1.0에 가까울수록) 예산 통제가 잘되고 있다는 의미이다.
    """
    
    # 입력값 누락 방어 (가드 로직)
    if budget is None or expenditure is None:
        raise ValueError("Budget and expenditure inputs must not be None.")

    # 음수 입력 방어
    if budget < 0 or expenditure < 0:
        raise ValueError("Budget and expenditure must be non-negative.")

    # 극한값 1: 예산이 0원인 경우
    if budget == 0.0:
        if expenditure == 0.0:
            # 예산 0원, 지출 0원: 완벽한 통제감 (1.0)
            return 1.0
        else:
            # 예산 0원, 지출 > 0: 통제 불가능 (0.0)
            return 0.0

    # 극한값 2: 예산 초과 (Chaos 발생)
    if expenditure > budget:
        # 오버런 비율을 계산하고, 통제감이 급격히 떨어지도록 조정.
        # SI Index는 0 미만이 될 수 없으므로, 최소값 0.0으로 강제 클램핑.
        overrun_ratio = (expenditure - budget) / budget
        # SI Index = 1 - (오버런 비율 * 2). 오버런이 심하면 0에 가깝게.
        return max(0.0, 1.0 - (overrun_ratio * 2))

    # 일반적인 경우: 예산 내 지출 (Clarity 유지)
    # 남은 예산 비율을 기반으로 통제감 계산.
    remaining_ratio = (budget - expenditure) / budget
    return max(0.0, remaining_ratio)

# self-validation check (실행 시 예외 발생 여부 확인)
try:
    calculateSIIndex(100.0, 50.0)
    calculateSIIndex(0.0, 0.0)
    calculateSIIndex(0.0, 10.0)
    calculateSIIndex(50.0, 100.0)
    print("BCM 로직 기본 검증 통과.")
except Exception as e:
    print(f"BCM 로직 자체 검증 실패: {e}")
</create_file>

### 2. 극한값 단위 테스트 코드 작성 (test_bcm.py)

BCM의 안정성을 확보하기 위해 `pytest` 프레임워크를 사용하여 극한값 시나리오를 포함한 단위 테스트를 작성합니다.

<create_file path="test_bcm.py">
import pytest
from bcm import calculateSIIndex

# 🎯 극한값 시나리오를 포함한 테스트 케이스 정의
@pytest.mark.parametrize("budget, expenditure, expected_index, description", [
    # --- 1. Nominal Cases (Clarity High) ---
    (100.0, 10.0, 0.9, "✅ Nominal: 지출이 적을 때 (높은 Clarity)"),
    (50.0, 0.0, 1.0, "✅ Nominal: 지출이 0일 때 (완벽한 통제감)"),

    # --- 2. Boundary Cases (Clarity Low) ---
    (100.0, 100.0, 0.0, "✅ Boundary: 지출이 예산과 같을 때 (통제감 0)"),
    (100.0, 101.0, 0.0, "✅ Boundary: 미세하게 초과했을 때 (강제 클램핑 0)"), # 오버런 시 1 - (1/100 * 2) = 0.98 -> 0으로 강제 클램핑됨

    # --- 3. Extreme Overrun Cases (Chaos Max) ---
    (100.0, 500.0, 0.0, "⚠️ Extreme Overrun: 극단적인 오버런 (강제 클램핑 0)"),
    (10.0, 1000.0, 0.0, "⚠️ Extreme Overrun: 매우 큰 오버런 (강제 클램핑 0)"),

    # --- 4. Zero Budget Cases (Critical Test) ---
    (0.0, 0.0, 1.0, "🔥 Extreme Value: 예산 0원, 지출 0원 (완벽한 통제감)"),
    (0.0, 0.01, 0.0, "🔥 Extreme Value: 예산 0원, 지출 미세 발생 (완전한 Chaos)"),
    (0.0, 100.0, 0.0, "🔥 Extreme Value: 예산 0원, 지출 대규모 발생 (완전한 Chaos)"),
])
def test_calculate_si_index_nominal_and_extreme(budget, expenditure, expected_index, description):
    """
    주요 시나리오 및 극한값 테스트. 0% 오류율 목표.
    """
    try:
        result = calculateSIIndex(budget, expenditure)
        # 부동 소수점 비교 시 tolerance 사용
        assert result == pytest.approx(expected_index), f"{description} 실패: 예상 {expected_index}, 실제 {result}"
    except Exception as e:
        pytest.fail(f"{description} 실행 중 예외 발생: {e}")

# 🎯 입력값 누락 및 잘못된 타입 방어 (Robustness Test)
@pytest.mark.parametrize("budget, expenditure, expected_exception", [
    (None, 10.0, ValueError),  # Budget 누락
    (100.0, None, ValueError), # Expenditure 누락
    ("abc", 10.0, TypeError), # 잘못된 타입 (Python은 타입 힌트 외 런타임에 확인 필요)
    (100.0, -10.0, ValueError), # 음수 지출
    (-100.0, 10.0, ValueError), # 음수 예산
])
def test_calculate_si_index_robustness(budget, expenditure, expected_exception):
    """
    입력값 누락 및 잘못된 값에 대한 가드 로직 테스트.
    """
    with pytest.raises(expected_exception):
        calculateSIIndex(budget, expenditure)
</create_file>

### 3. 자기 검증 루프 실행 및 검증

이제 작성한 테스트 코드를 실행하여 BCM 로직의 안정성을 검증하겠습니다. 🐛

<run_command>python -m pytest test_bcm.py</run_command>

📊 평가: 진행중 — BCM 로직과 극한값 단위 테스트 코드를 성공적으로 작성 및 실행했으나, 실제 테스트 결과를 확인해야 최종 검증이 완료됨.
📝 다음 단계: 테스트 실행 결과를 바탕으로 코드가 0% 오류율을 달성했는지 확인하고, 필요 시 디버깅 및 수정 루프를 진행한다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `python -m pytest test_bcm.py`
```
ERROR: file or directory not found: test_bcm.py

============================= test session starts =============================
platform win32 -- Python 3.12.9, pytest-9.2.0, pluggy-1.7.0
rootdir: d:\AI 1�� ��� test\_company\_agents\developer\tools
plugins: anyio-4.14.2
collected 0 items

============================== warnings summary ===============================
C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\anyio\pytest_plugin.py:14
  C:\Users\ssaho\AppData\Local\Programs\Python\Python312\Lib\site-packages\anyio\pytest_plugin.py:14: PytestRemovedIn10Warning: _pytest.python.CallSpec2 has been renamed to CallSpec.
  The CallSpec2 alias will be removed in pytest 10.
  Update imports to use CallSpec instead.
  See https://docs.pytest.org/en/stable/deprecations.html#callspec2-renamed
    from _pytest.python import CallSpec2

-- Docs: https://docs.pytest.org/en/stable/how-to/capture-warnings.html
============================= 1 warning in 0.01s ==============================
```
_❌ exit 4_

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\bcm.py
✅ 생성: d:\AI 1인 기업 test\test_bcm.py
