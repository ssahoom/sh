import unittest
from app.services.si_index_calculator import calculate_si_index

class TestSiIndexCalculator(unittest.TestCase):
    """
    SI Index 계산 로직의 정밀도(99%)와 안정성을 테스트합니다.
    """

    def test_perfect_clarity_state(self):
        # 99% 이상 준수 (완벽한 통제 상태)
        budget = 1000.0
        spending = 10.0  # 99% 이상 준수
        result = calculate_si_index(budget, spending)
        self.assertEqual(result['status'], 'Clarity')
        self.assertEqual(result['si_index'], 1.0)
        self.assertTrue(result['execution_time_ms'] < 10.0) # 성능 검증

    def test_boundary_clarity_state(self):
        # 99% 경계값 (예: 1000 - 1 = 999. 999/1000 = 0.999)
        budget = 1000.0
        spending = 1.0
        result = calculate_si_index(budget, spending)
        self.assertEqual(result['status'], 'Clarity')
        self.assertEqual(result['si_index'], 1.0)

    def test_chaos_state_at_threshold(self):
        # 0.99 미만 (즉, 0.01% 초과) -> Chaos로 분류되어야 함
        budget = 1000.0
        spending = 10.01 # 0.9899... -> 99% 미만
        result = calculate_si_index(budget, spending)
        self.assertEqual(result['status'], 'Chaos')
        self.assertLess(result['si_index'], 1.0) # 1.0이 아님을 확인

    def test_chaos_state_significant_overrun(self):
        # 큰 폭의 예산 초과
        budget = 1000.0
        spending = 2000.0
        result = calculate_si_index(budget, spending)
        self.assertEqual(result['status'], 'Chaos')
        self.assertEqual(result['si_index'], 0.0) # 예산 초과 시 0.0

    def test_invalid_input(self):
        # 엣지 케이스: 0 예산 할당
        budget = 0.0
        spending = 10.0
        result = calculate_si_index(budget, spending)
        self.assertEqual(result['status'], 'Chaos')
        self.assertEqual(result['si_index'], 0.0)
        self.assertIn("Invalid budget allocation", result['message'])

if __name__ == '__main__':
    unittest.main()