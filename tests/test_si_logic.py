import unittest
from app.budget_controller import BudgetController, MAX_ACCEPTABLE_VARIANCE_RATE

class TestBudgetController(unittest.TestCase):
    """
    BudgetController의 핵심 로직(계산, 통제)이 요구사항을 충족하는지 검증합니다.
    """

    def test_01_perfect_control(self):
        """
        예산 초과가 전혀 없는 완벽한 통제 상태를 테스트합니다. (Clarity State)
        """
        # 예산 100,000,000원, 지출 0원, 변동 0원
        controller = BudgetController(project_budget=100000000.0, current_spend=0.0, estimated_variance=0.0)
        self.assertTrue(controller.check_budget_control(), "완벽한 통제 상태에서 실패해야 함")
        self.assertAlmostEqual(controller.calculate_budget_variance_rate(), 0.0, places=8)

    def test_02_borderline_control(self):
        """
        최대 허용치(0.0001) 경계선 상의 통제 상태를 테스트합니다.
        (0.0001 * 100,000,000 = 10,000원)
        """
        # 예산 100,000,000원, 지출 10,000원, 변동 0원
        controller = BudgetController(project_budget=100000000.0, current_spend=10000.0, estimated_variance=0.0)
        # 경계선은 허용 범위 내여야 합니다.
        self.assertTrue(controller.check_budget_control(), "경계선 상의 통제 상태에서 통과해야 함")
        self.assertAlmostEqual(controller.calculate_budget_variance_rate(), 0.0001, places=8)

    def test_03_chaos_state_exceeded(self):
        """
        최대 허용치(0.0001)를 초과하는 Chaos 상태를 테스트합니다.
        (0.0001 * 100,000,000 = 10,000원. 10,001원 지출)
        """
        # 예산 100,000,000원, 지출 10,001원, 변동 0원
        controller = BudgetController(project_budget=100000000.0, current_spend=10001.0, estimated_variance=0.0)
        self.assertFalse(controller.check_budget_control(), "초과 상태에서 통제 실패해야 함 (Chaos)")
        self.assertGreater(controller.calculate_budget_variance_rate(), MAX_ACCEPTABLE_VARIANCE_RATE)

    def test_04_high_variance_with_estimation(self):
        """
        추정 변동이 포함되었을 때, 통제 불가능한 상태를 테스트합니다.
        """
        # 예산 100,000,000원, 지출 5,000원, 추정 변동 10,001원
        controller = BudgetController(project_budget=100000000.0, current_spend=5000.0, estimated_variance=10001.0)
        self.assertFalse(controller.check_budget_control(), "추정 변동으로 인해 통제 불가능해야 함")

    def test_05_invalid_input(self):
        """
        입력 값이 음수일 때 예외 처리가 올바른지 확인합니다.
        """
        with self.assertRaises(ValueError):
            BudgetController(project_budget=-100.0, current_spend=0.0)

if __name__ == '__main__':
    unittest.main()