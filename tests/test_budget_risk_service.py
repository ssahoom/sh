import unittest
import sys
import os
# 프로젝트 루트 디렉토리에서 core 모듈을 임포트할 수 있도록 sys 경로 설정
sys.path.insert(0, os.path.abspath('../core')) 
from budget_risk_service import calculate_clarity_score

class TestBudgetRiskService(unittest.TestCase):
    
    def setUp(self):
        # 기본 안정적 조건 설정 (StdDev=0.1, CDR=1.0)
        self.std_dev_safe = 0.1
        self.cdr_ratio_safe = 1.0
        
    def test_ideal_case_full_clarity(self):
        """
        최적의 조건(StdDev=0, CDR=1.0, Deviation=0)에서 100점 달성 검증.
        """
        score = calculate_clarity_score(0.0, 1.0, 0.0)
        self.assertAlmostEqual(score, 100.0, places=2, msg="최적 조건에서 100점 미만으로 계산됨.")

    def test_worst_case_chaos(self):
        """
        최악의 조건(StdDev=1.0, CDR=0.5, Deviation=1.0)에서 0점 근접 검증.
        """
        score = calculate_clarity_score(1.0, 0.5, 1.0)
        self.assertLess(score, 10.0, msg="최악 조건에서 점수가 지나치게 높게 나옴.")

    # 🐛 0.01% 경계값 집중 테스트
    def test_boundary_value_just_inside(self):
        """
        경계값(0.0001) 바로 안쪽에서 시스템이 높은 Clarity Score를 유지하는지 검증.
        """
        deviation = 0.000099  # 경계값보다 아주 미세하게 작음
        # 안정성(50) + 효율성(40) + 위험(100% 유지) = 100점 근접
        score = calculate_clarity_score(self.std_dev_safe, self.cdr_ratio_safe, deviation)
        self.assertGreater(score, 95.0, msg=f"경계값 내부에서 Clarity Score가 급락함. (Score: {score})")

    def test_boundary_value_at_threshold(self):
        """
        경계값(0.0001) 바로 위에서 시스템이 페널티를 시작하는지 검증.
        """
        deviation = 0.000101  # 경계값보다 아주 미세하게 큼
        # 페널티가 아주 미세하게 적용되어야 함 (100점 미만이어야 함)
        score = calculate_clarity_score(self.std_dev_safe, self.cdr_ratio_safe, deviation)
        self.assertLess(score, 100.0, msg=f"경계값에서 페널티가 적용되지 않음. (Score: {score})")
        
    def test_significant_overrun(self):
        """
        심각한 예산 초과 시 (예: 10% 초과) Clarity Score가 급격히 하락하는지 검증.
        """
        deviation = 0.10  # 10% 초과
        score = calculate_clarity_score(self.std_dev_safe, self.cdr_ratio_safe, deviation)
        self.assertLess(score, 50.0, msg=f"심각한 초과에서 Clarity Score가 충분히 낮아지지 않음. (Score: {score})")

if __name__ == '__main__':
    unittest.main()