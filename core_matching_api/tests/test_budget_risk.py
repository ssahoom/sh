import pytest
from core_matching_api.services.budget_risk_service import calculate_clarity_score, calculate_risk_score, MAX_ACCEPTABLE_RISK

# 테스트 데이터: 완벽한 안정성
PERFECT_STD = 0.0001
PERFECT_CDR = 0.0001
PERFECT_SCORE = 1.0

# 테스트 데이터: 최대 허용 리스크 (Risk Score 0.5)
MAX_RISK_STD = MAX_ACCEPTABLE_RISK / 2
MAX_RISK_CDR = MAX_ACCEPTABLE_RISK / 2
MAX_RISK_SCORE = 0.5

# 테스트 데이터: 초과 리스크 (Risk Score 1.0)
OVER_RISK_STD = MAX_ACCEPTABLE_RISK * 2
OVER_RISK_CDR = MAX_ACCEPTABLE_RISK * 2
OVER_RISK_SCORE = 1.0


@pytest.mark.parametrize("std_dev, cdr_ratio, expected_clarity", [
    (PERFECT_STD, PERFECT_CDR, PERFECT_SCORE),
    (MAX_RISK_STD, MAX_RISK_CDR, 0.5),
    (OVER_RISK_STD, OVER_RISK_CDR, 0.0),
])
def test_clarity_score_mapping(std_dev, cdr_ratio, expected_clarity):
    """
    Std Dev와 CDR Ratio가 명시된 목표치에 따라 정확하게 Clarity Score로 매핑되는지 검증합니다.
    (투명성 및 재현 가능성 검증)
    """
    calculated_score = calculate_clarity_score(std_dev, cdr_ratio)
    assert abs(calculated_score - expected_clarity) < 1e-4, f"Expected {expected_clarity}, got {calculated_score}"

def test_risk_score_normalization():
    """
    리스크 점수가 MAX_ACCEPTABLE_RISK를 초과할 때 1.0으로 클리핑되는지 확인합니다.
    """
    risk = calculate_risk_score(OVER_RISK_STD, OVER_RISK_CDR)
    # 클리핑되어야 하므로 1.0에 근접해야 함
    assert risk == 1.0
    
    # 정상 범위 테스트
    risk_normal = calculate_risk_score(MAX_RISK_STD, MAX_RISK_CDR)
    assert risk_normal == 0.5