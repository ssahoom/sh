import unittest
from budget_controller import BudgetController, MAX_ACCEPTABLE_VARIANCE_RATE

class TestBudgetController(unittest.TestCase):
    
    def setUp(self):
        """각 테스트 실행 전에 Controller 인스턴스를 초기화합니다."""
        self.controller = BudgetController()
        self.initial_budget = 100000.0

    def test_01_clarity_material_locked(self):
        """자재 잠금이 되어 있고 편차율이 기준 이하일 때 (Clarity) 테스트"""
        # 요청 비용: 5.0. 편차율: 5.0 / 100000.0 = 0.00005 (0.0001 이하)
        result = self.controller.analyze_change_request(
            current_budget=self.initial_budget, 
            requested_change_cost=5.0, 
            material_lock_status=True
        )
        self.assertTrue(result['is_controlled'], "Clarity Case failed: Should be controlled.")
        self.assertLessEqual(result['budget_variance_rate'], MAX_ACCEPTABLE_VARIANCE_RATE)
        
    def test_02_chaos_exceeding_limit(self):
        """요청 비용이 기준 초과일 때 (Chaos) 테스트"""
        # 요청 비용: 10.01. 편차율: 10.01 / 100000.0 = 0.0001001 (0.0001 초과)
        result = self.controller.analyze_change_request(
            current_budget=self.initial_budget, 
            requested_change_cost=10.01, 
            material_lock_status=True
        )
        self.assertFalse(result['is_controlled'], "Chaos Case failed: Should exceed limit.")
        self.assertGreater(result['budget_variance_rate'], MAX_ACCEPTABLE_VARIANCE_RATE)

    def test_03_chaos_unlocked_material(self):
        """자재 잠금이 풀려 변동성(Variance Factor)이 적용되어 Chaos가 발생하는지 테스트"""
        # 기본 요청 비용 10.0. 자재 풀림 시 최소 변동분 (1.001) 적용.
        # 10.0 * 1.001 = 10.01. 편차율: 0.0001001 (Chaos)
        result = self.controller.analyze_change_request(
            current_budget=self.initial_budget, 
            requested_change_cost=10.0, 
            material_lock_status=False
        )
        self.assertFalse(result['is_controlled'], "Unlocked Material Case failed: Should be Chaos due to variance.")
        
    def test_04_zero_change_request(self):
        """변경 요청이 없을 때 (0) 테스트"""
        result = self.controller.analyze_change_request(
            current_budget=self.initial_budget, 
            requested_change_cost=0.0, 
            material_lock_status=True
        )
        self.assertTrue(result['is_controlled'], "Zero Change Case failed: Should always be controlled.")
        self.assertEqual(result['budget_variance_rate'], 0.0)

    def test_05_performance_p95_check(self):
        """성능 검증: 단일 호출이 300ms 미만인지 확인"""
        # 실제 환경에서는 반복 테스트가 필요하나, 단일 호출의 속도를 확인
        result = self.controller.analyze_change_request(
            current_budget=self.initial_budget, 
            requested_change_cost=5.0, 
            material_lock_status=True
        )
        # 이 로직은 매우 가볍기 때문에 항상 통과할 것으로 예상합니다.
        self.assertLess(result['execution_time_ms'], 300.0, "Performance Check failed: Execution time exceeds 300ms.")

if __name__ == "__main__":
    unittest.main(argv=['first-arg-is-ignored'], exit=False)