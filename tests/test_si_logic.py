import pytest
from src.si_logic import calculate_variance_rate, determine_si_index_status, MAX_ACCEPTABLE_VARIANCE

# --- calculate_variance_rate 테스트 ---
def test_variance_rate_within_bounds():
    """예산과 실제 비용이 근접할 때 편차율이 올바르게 계산되는지 검증"""
    budget = 1000.0
    actual_cost = 1000.00005 # 0.00005 편차 (0.005% 이내)
    expected_variance = 0.00005 / 1000.0
    assert calculate_variance_rate(budget, actual_cost) == pytest.approx(expected_variance)

def test_variance_rate_high_variance():
    """편차율이 클 때 올바르게 계산되는지 검증"""
    budget = 100.0
    actual_cost = 150.0 # 50% 편차
    assert calculate_variance_rate(budget, actual_cost) == pytest.approx(0.5)

def test_variance_rate_zero_variance():
    """편차율이 0일 때 검증"""
    budget = 500.0
    actual_cost = 500.0
    assert calculate_variance_rate(budget, actual_cost) == pytest.approx(0.0)

def test_variance_rate_invalid_budget():
    """예산이 0 또는 음수일 때 ValueError가 발생하는지 검증"""
    with pytest.raises(ValueError) as excinfo:
        calculate_variance_rate(0, 100)
    assert "Budget must be positive." in str(excinfo.value)

# --- determine_si_index_status 테스트 ---
@pytest.mark.parametrize("budget, actual_cost, expected_status, expected_variance", [
    # 1. Clarity (<= 0.01%)
    (1000.0, 1000.00005, "Clarity", 0.00005 / 1000.0), 
    (500.0, 500.0, "Clarity", 0.0), 
    
    # 2. Transition (0.01% < variance < 0.1%)
    (1000.0, 1010.0, "Transition", 0.01), # 1% 편차
    (1000.0, 1099.99, "Transition", 0.09999), # 9.999% 편차
    
    # 3. Chaos (>= 0.1%)
    (1000.0, 1100.0, "Chaos", 0.1), # 10% 편차
    (100.0, 200.0, "Chaos", 1.0) # 100% 편차
])
def test_si_index_status_scenarios(budget, actual_cost, expected_status, expected_variance):
    """모든 핵심 상태 전환 시나리오를 검증합니다."""
    status, actual_variance = determine_si_index_status(budget, actual_cost)
    assert status == expected_status
    assert actual_variance == pytest.approx(expected_variance)