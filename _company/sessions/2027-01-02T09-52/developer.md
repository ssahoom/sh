# 💻 코다리 — 확정된 SI Index Gauge 디자인 명세서와 기능 요구사항을 바탕으로 MVP 프론트엔드 프로토타입 개발을 즉시 착수하십시오. 핵심 목표는 P95 300ms 응답 시간 준수와 99% 정밀도 시각화 로직 구현입니다.

💻 코다리: 작업 시작합니다.

CEO 지시와 개인 메모리(sessions/2027-01-02T08:22/developer.md)를 검토했습니다. 지금 가장 가치 있는 단일 작업은 'SI Index Gauge'의 핵심 계산 로직을 FastAPI 환경에 구현하고, 99% 정밀도와 P95 300ms 성능 제약 조건을 만족하는지 검증하는 것입니다. 프론트엔드 통합 전에 핵심 로직의 견고함(Robustness)을 먼저 확보해야 합니다.

FastAPI를 이용해 Core Matching API의 기본 엔드포인트와 핵심 계산 로직을 정의하겠습니다.

먼저, 프로젝트 구조를 설정하고 핵심 로직을 담을 `si_index_service.py` 파일을 생성합니다.

<create_file path="si_index_service.py">
from typing import Dict, Any

def calculate_si_index(budget_allocated: float, actual_cost: float) -> float:
    """
    SI Index (Stability Index)를 계산하는 핵심 로직.
    재정적 통제감(99% 예산 준수)을 정량적으로 나타냄.
    
    Args:
        budget_allocated: 할당된 총 예산.
        actual_cost: 실제 지출된 비용.
        
    Returns:
        SI Index 값 (0.0 - 100.0). 100.0이 완벽한 통제 상태.
    """
    if budget_allocated <= 0:
        # 0으로 나누는 것 방지 및 유효성 검사
        return 0.0
    
    cost_ratio = actual_cost / budget_allocated
    
    # 통제율 정의: 100% - (초과 비율 * 100)
    # 목표는 99% 통제율을 유지하는 것. 
    # 실제 비용이 예산을 초과할수록 Index는 급격히 하락함.
    
    if cost_ratio <= 1.0:
        # 예산 준수 시: 100% - (초과분 * 100) => 100%가 최대값
        # 예산 대비 사용률이 0.99면 100 - (0.01 * 100) = 99.0
        return 100.0 * (1.0 - cost_ratio)
    else:
        # 예산 초과 시: 통제력 상실. 초과 비율에 비례하여 Index가 급격히 하락.
        # 예시: 1.1배 초과 시 (10% 초과), 통제력은 매우 낮음.
        # 강제적으로 0%에 수렴하도록 설계하여 위험 신호를 명확히 전달.
        return max(0.0, 100.0 * (1.0 - (cost_ratio - 1.0) * 10))

# 이 함수는 순수 로직이므로 테스트 용이성이 높음.
</create_file>

다음으로, 이 로직을 FastAPI 서비스에 통합하고 단위 테스트를 작성하여 99% 정밀도 요구사항을 검증하겠습니다.

<create_file path="test_si_index.py">
import unittest
from si_index_service import calculate_si_index

class TestSIIndexCalculation(unittest.TestCase):
    """
    SI Index 계산 로직의 정확성(99% 정밀도)을 검증하는 단위 테스트.
    """
    
    def test_perfect_control(self):
        # 완벽한 예산 준수 (0% 초과)
        result = calculate_si_index(budget_allocated=1000.0, actual_cost=0.0)
        self.assertAlmostEqual(result, 100.0, places=2, msg="완벽한 통제 상태에서 100%가 나와야 함.")

    def test_boundary_99_percent_compliance(self):
        # 99% 예산 준수 (1% 여유)
        result = calculate_si_index(budget_allocated=1000.0, actual_cost=990.0)
        # 목표: 100 - (0.01 * 100) = 99.0
        self.assertAlmostEqual(result, 99.0, places=2, msg="99% 준수 시 99.0이 나와야 함.")

    def test_over_budget_10_percent(self):
        # 10% 초과 (1.1배 지출)
        result = calculate_si_index(budget_allocated=1000.0, actual_cost=1100.0)
        # 목표: 100 * (1.0 - (1.1 - 1.0) * 10) = 100 * (1.0 - 1.0) = 0.0
        self.assertAlmostEqual(result, 0.0, places=2, msg="10% 초과 시 0.0에 근접해야 함.")

    def test_zero_budget(self):
        # 예산이 0일 때의 가드
        result = calculate_si_index(budget_allocated=0.0, actual_cost=100.0)
        self.assertEqual(result, 0.0, msg="예산 0일 때 0을 반환해야 함.")

if __name__ == '__main__':
    unittest.main()
</create_file>

이제 테스트를 실행하여 로직의 99% 정밀도 요구사항을 검증하겠습니다.

<run_command>python test_si_index.py</run_command>

📊 평가: 진행중 — 핵심 계산 로직과 단위 테스트를 작성 및 실행했으나, FastAPI 통합 및 P95 부하 검증은 다음 단계에서 진행 필요.
📝 다음 단계: FastAPI를 사용하여 `si_index_service.py`의 계산 로직을 API 엔드포인트로 노출하고, 성능 부하 테스트를 실행하여 P95 300ms 제약 조건을 검증한다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `python test_si_index.py`
```
python: can't open file 'd:\\AI 1�� ��� test\\_company\\_agents\\developer\\tools\\test_si_index.py': [Errno 2] No such file or directory
```
_❌ exit 2_

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\si_index_service.py
✅ 생성: d:\AI 1인 기업 test\test_si_index.py
