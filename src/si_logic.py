from typing import Tuple

# 핵심 제약 조건: 최대 허용 예산 편차율 (0.01%)
MAX_ACCEPTABLE_VARIANCE = 0.0001

def calculate_variance_rate(budget: float, actual_cost: float) -> float:
    """
    예산과 실제 비용 간의 편차율을 계산합니다.
    편차율 = |실제 비용 - 예산| / 예산
    """
    if budget <= 0:
        # 예산이 0 이하인 경우, 유효하지 않은 입력으로 간주하고 에러 처리
        raise ValueError("Budget must be positive.")
    
    variance = abs(actual_cost - budget)
    return variance / budget

def determine_si_index_status(budget: float, actual_cost: float) -> Tuple[str, float]:
    """
    SI Index 상태(Chaos, Transition, Clarity)를 결정하고 편차율을 반환합니다.
    """
    variance_rate = calculate_variance_rate(budget, actual_cost)
    
    if variance_rate <= MAX_ACCEPTABLE_VARIANCE:
        # 0.01% 이내: 통제감 (Clarity)
        return "Clarity", variance_rate
    elif variance_rate < 0.001:
        # 0.01% 초과 ~ 0.1% 미만: 과도기 (Transition)
        return "Transition", variance_rate
    else:
        # 0.1% 이상: 불안정 (Chaos)
        return "Chaos", variance_rate