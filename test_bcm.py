import pytest
from bcm import calculateSIIndex

# 🎯 극한값 시나리오를 포함한 테스트 케이스 정의
@pytest.mark.parametrize("budget, expenditure, expected_index, description", [
    # --- 1. Nominal Cases (Clarity High) ---
    (100.0, 10.0, 0.9, "✅ Nominal: 지출이 적을 때 (높은 Clarity)"),
    (50.0, 0.0, 1.0, "✅ Nominal: 지출이 0일 때 (완벽한 통제감)"),

    # --- 2. Boundary Cases (Clarity Low) ---
    (100.0, 100.0, 0.0, "✅ Boundary: 지출이 예산과 같을 때 (통제감 0)"),
    (100.0, 101.0, 0.0, "✅ Boundary: 미세하게 초과했을 때 (강제 클램핑 0)"), # 오버런 시 1 - (1/100 * 2) = 0.98 -> 0으로 강제 클램핑됨

    # --- 3. Extreme Overrun Cases (Chaos Max) ---
    (100.0, 500.0, 0.0, "⚠️ Extreme Overrun: 극단적인 오버런 (강제 클램핑 0)"),
    (10.0, 1000.0, 0.0, "⚠️ Extreme Overrun: 매우 큰 오버런 (강제 클램핑 0)"),

    # --- 4. Zero Budget Cases (Critical Test) ---
    (0.0, 0.0, 1.0, "🔥 Extreme Value: 예산 0원, 지출 0원 (완벽한 통제감)"),
    (0.0, 0.01, 0.0, "🔥 Extreme Value: 예산 0원, 지출 미세 발생 (완전한 Chaos)"),
    (0.0, 100.0, 0.0, "🔥 Extreme Value: 예산 0원, 지출 대규모 발생 (완전한 Chaos)"),
])
def test_calculate_si_index_nominal_and_extreme(budget, expenditure, expected_index, description):
    """
    주요 시나리오 및 극한값 테스트. 0% 오류율 목표.
    """
    try:
        result = calculateSIIndex(budget, expenditure)
        # 부동 소수점 비교 시 tolerance 사용
        assert result == pytest.approx(expected_index), f"{description} 실패: 예상 {expected_index}, 실제 {result}"
    except Exception as e:
        pytest.fail(f"{description} 실행 중 예외 발생: {e}")

# 🎯 입력값 누락 및 잘못된 타입 방어 (Robustness Test)
@pytest.mark.parametrize("budget, expenditure, expected_exception", [
    (None, 10.0, ValueError),  # Budget 누락
    (100.0, None, ValueError), # Expenditure 누락
    ("abc", 10.0, TypeError), # 잘못된 타입 (Python은 타입 힌트 외 런타임에 확인 필요)
    (100.0, -10.0, ValueError), # 음수 지출
    (-100.0, 10.0, ValueError), # 음수 예산
])
def test_calculate_si_index_robustness(budget, expenditure, expected_exception):
    """
    입력값 누락 및 잘못된 값에 대한 가드 로직 테스트.
    """
    with pytest.raises(expected_exception):
        calculateSIIndex(budget, expenditure)