# tests/test_budget_service.py
import unittest
import typing as t
from services.budget_service import BudgetService, BudgetItem, Selection, VarianceResult, load_budget_data_from_spec

class TestBudgetService(unittest.TestCase):
    """
    BudgetService의 핵심 계산 로직에 대한 단위 테스트.
    핵심 USP인 예산 통제 로직의 정확성을 검증한다.
    """

    def setUp(self):
        # 모든 테스트 전에 데이터 로드
        self.budget_data = load_budget_data_from_spec()
        self.service = BudgetService(self.budget_data)

    def test_cost_calculation_accuracy(self):
        """
        선택된 항목들의 최소/최대 비용 합산이 정확한지 검증.
        """
        # 1. 타일 (바닥/벽) 10㎡ 선택
        selections = [
            Selection("tile_floor", 10.0),
            # 2. 위생도기 1 Set 선택
            Selection("sanitary_set", 1.0),
        ]
        min_cost, max_cost = self.service.calculate_cost_range(selections)

        # 타일 최소: 400,000 * 10 = 4,000,000
        # 타일 최대: 1,200,000 * 10 = 12,000,000
        # 위생도기 최소: 600,000 * 1 = 600,000
        # 위생도기 최대: 1,500,000 * 1 = 1,500,000
        
        expected_min = 4000000 + 600000
        expected_max = 12000000 + 1500000

        self.assertAlmostEqual(min_cost, expected_min, places=2)
        self.assertAlmostEqual(max_cost, expected_max, places=2)

    def test_variance_control_successful(self):
        """
        실제 비용이 최소 예산 대비 1.01% 이내일 때 통제 성공(True)으로 반환하는지 검증.
        """
        # 최소 예상 비용: 4,600,000원 (타일 10㎡ + 위생도기 1 Set)
        min_cost = 4600000.0
        
        # 실제 비용을 최소 비용의 1.01% 이내로 설정 (예: 1.005배)
        actual_cost = min_cost * 1.005 
        
        result = self.service.verify_budget_control([Selection("tile_floor", 10.0), Selection("sanitary_set", 1.0)], actual_cost)
        
        self.assertTrue(result.is_in_control)
        self.assertAlmostEqual(result.budget_ratio, 1.005, places=3)

    def test_variance_control_failed_chaos(self):
        """
        실제 비용이 1.01%를 초과할 때 통제 실패(False)로 반환하는지 검증. (Chaos State)
        """
        # 최소 예상 비용: 4,600,000원
        min_cost = 4600000.0
        
        # 실제 비용을 최소 비용의 1.02%로 설정
        actual_cost = min_cost * 1.02 
        
        result = self.service.verify_budget_control([Selection("tile_floor", 10.0), Selection("sanitary_set", 1.0)], actual_cost)
        
        self.assertFalse(result.is_in_control)
        self.assertAlmostEqual(result.budget_ratio, 1.02, places=3)

    def test_unknown_item_handling(self):
        """
        알 수 없는 항목 ID가 입력되었을 때 예외가 발생하는지 검증 (Input Validation).
        """
        selections = [Selection("unknown_item", 1.0)]
        with self.assertRaises(ValueError):
            self.service.calculate_cost_range(selections)


if __name__ == '__main__':
    unittest.main()