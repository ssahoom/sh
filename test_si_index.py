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