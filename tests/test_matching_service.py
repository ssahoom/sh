import unittest
from core_matching_api.matching_service import MatchingService
from core_matching_api.models import UserRequest, VendorProfile, MatchResult

class TestMatchingService(unittest.TestCase):

    def setUp(self):
        # 테스트 환경 설정
        self.user_req = UserRequest(
            target_budget=5000000, 
            desired_style="Warm Beige", 
            priority_features=["Custom Design"]
        )

    def test_bai_budget_adherence_index(self):
        # 1. 예산 준수 (완벽)
        bai_perfect = MatchingService.calculate_budget_adherence_index(5000000, 5000000)
        self.assertAlmostEqual(bai_perfect, 1.0)

        # 2. 예산 초과 (페널티)
        bai_over = MatchingService.calculate_budget_adherence_index(5000000, 7500000)
        self.assertAlmostEqual(bai_over, 0.6667)

        # 3. 예산 미달 (점수 제한 확인)
        bai_under = MatchingService.calculate_budget_adherence_index(5000000, 2500000)
        self.assertGreater(bai_under, 1.0) # 실제 로직상 2.0까지 허용되므로 2.0에 근접

        # 4. 비용 0 (안전 장치 확인)
        bai_zero = MatchingService.calculate_budget_adherence_index(5000000, 0)
        self.assertEqual(bai_zero, 0.0)

    def test_pps_process_predictability_score(self):
        # 1. 완벽한 예측 가능성 (표준편차 0)
        pps_perfect = MatchingService.calculate_process_predictability_score(0.0)
        self.assertAlmostEqual(pps_perfect, 1.0)

        # 2. 보통 수준의 변동성 (표준편차 1)
        pps_normal = MatchingService.calculate_process_predictability_score(1.0)
        self.assertAlmostEqual(pps_normal, 0.5)

        # 3. 높은 변동성 (표준편차 5)
        pps_high = MatchingService.calculate_process_predictability_score(5.0)
        self.assertAlmostEqual(pps_high, 0.1667)

    def test_full_matching_score(self):
        # 1. 최적 매칭 시나리오 (BAI=1.0, PPS=1.0, Sat=1.0)
        vendor_best = VendorProfile(
            vendor_id="V001", vendor_name="BestFit", estimated_cost=5000000, 
            design_satisfaction_score=1.0, process_std_dev=0.0, matches_style=True
        )
        result_best = MatchingService.match_vendor(self.user_req, vendor_best)
        # Score = (0.4 * 1.0) + (0.6 * ((1.0 + 1.0)/2)) = 0.4 + 0.6 = 1.0
        self.assertAlmostEqual(result_best.final_match_score, 1.0)
        self.assertTrue(result_best.is_recommended)

        # 2. 예산 초과 및 변동성 높은 경우 (Worst Case)
        vendor_worst = VendorProfile(
            vendor_id="V002", vendor_name="HighRisk", estimated_cost=10000000, 
            design_satisfaction_score=0.8, process_std_dev=5.0, matches_style=True
        )
        result_worst = MatchingService.match_vendor(self.user_req, vendor_worst)
        # BAI = 0.5. PPS = 0.1667. Efficiency = (0.5 + 0.1667)/2 = 0.3333
        # Score = (0.4 * 0.8) + (0.6 * 0.3333) = 0.32 + 0.2 = 0.52
        self.assertAlmostEqual(result_worst.final_match_score, 0.52)
        self.assertFalse(result_worst.is_recommended)


if __name__ == '__main__':
    unittest.main()