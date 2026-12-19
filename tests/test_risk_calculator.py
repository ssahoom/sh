import unittest
import os
import sys

# 프로젝트 루트 경로 설정 (테스트 파일에서 모듈 임포트 가능하게)
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')))
from backend.risk_calculator import calculate_si_index

class TestRiskCalculator(unittest.TestCase):
    
    def test_perfect_safety_scenario(self):
        """
        모든 위험 변수가 최저치(0)일 때, SI 지수가 1.0에 근접하는지 검증.
        (즉, 모든 통제감이 최고일 때)
        """
        perfect_safety = {
            "DCR": 0.0, 
            "IRP": 0.0, 
            "VCR": 0.0, 
            "TCO": 0.0, 
            "MRR_VAR": 0.0
        }
        # 모든 가중치의 합이 1.0이므로, 0.0 입력 시 1.0이 나와야 함.
        self.assertAlmostEqual(calculate_si_index(perfect_safety), 1.0, places=4)

    def test_worst_case_scenario(self):
        """
        모든 위험 변수가 최고치(100)일 때, SI 지수가 0.0에 근접하는지 검증.
        (즉, 모든 위험이 최고일 때)
        """
        worst_case = {
            "DCR": 100.0, 
            "IRP": 100.0, 
            "VCR": 100.0, 
            "TCO": 100.0, 
            "MRR_VAR": 100.0
        }
        # 모든 가중치의 합이 0.0이 되어야 함.
        self.assertAlmostEqual(calculate_si_index(worst_case), 0.0, places=4)

    def test_mixed_risk_scenario(self):
        """
        특정 변수만 높은 위험도를 가질 때, 가중치가 반영되어 SI 지수가 낮아지는지 검증.
        (예: DCR이 매우 나쁘고 나머지는 완벽한 경우)
        """
        mixed_risk = {
            "DCR": 80.0,    # 위험 높음 (0.2 가중치)
            "IRP": 0.0,     # 위험 낮음 (0.25 가중치)
            "VCR": 0.0,     # 위험 낮음 (0.15 가중치)
            "TCO": 0.0,     # 위험 낮음 (0.2 가중치)
            "MRR_VAR": 0.0  # 위험 낮음 (0.1 가중치)
        }
        # 예상 계산: (20/100 * 0.30) + (1.0 * 0.25) + (1.0 * 0.15) + (1.0 * 0.20) + (1.0 * 0.10)
        # = 0.06 + 0.25 + 0.15 + 0.20 + 0.10 = 0.76
        self.assertAlmostEqual(calculate_si_index(mixed_risk), 0.76, places=4)

    def test_invalid_input_guard(self):
        """
        잘못된 형태의 입력(None 또는 비정상 값)이 들어올 때, 에러 핸들링이 작동하는지 검증.
        """
        invalid_input = {"DCR": "not_a_number"}
        # 에러 발생 시 0.0을 반환해야 함.
        self.assertEqual(calculate_si_index(invalid_input), 0.0)

if __name__ == '__main__':
    unittest.main()