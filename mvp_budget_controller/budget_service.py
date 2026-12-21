from typing import Dict, Tuple
from pydantic import BaseModel

# Researcher가 정의한 핵심 입력 변수들
class RenovationInputs(BaseModel):
    material_cost_range: Tuple[int, int]  # (Min, Max)
    labor_cost_range: Tuple[int, int]      # (Min, Max)
    contingency_cost_range: Tuple[int, int] # (Min, Max)

    def get_total_cost_range(self) -> Tuple[int, int]:
        """
        입력 변수들의 최소/최대 범위를 합산하여 전체 예산 범위를 반환한다.
        """
        min_total = sum(r[0] for r in [self.material_cost_range, self.labor_cost_range, self.contingency_cost_range])
        max_total = sum(r[1] for r in [self.material_cost_range, self.labor_cost_range, self.contingency_cost_range])
        return min_total, max_total

def calculate_budget_variance(
    inputs: RenovationInputs, 
    target_budget: int
) -> Tuple[float, str]:
    """
    핵심 USP: 1.01% 예산 통제 로직을 계산한다.
    
    Args:
        inputs: 변동성 항목의 최소/최대 범위.
        target_budget: 목표 예산 (기준점).

    Returns:
        (variance_percentage, status_message)
    """
    min_total, max_total = inputs.get_total_cost_range()
    
    # 1. 통제 가능 범위 (Target +/- 1.01%) 계산
    tolerance = 0.0101
    lower_bound = target_budget * (1 - tolerance)
    upper_bound = target_budget * (1 + tolerance)

    # 2. 현재 예산 범위가 통제 가능 범위에 포함되는지 확인 (핵심 로직)
    is_controlled = (min_total >= lower_bound) and (max_total <= upper_bound)
    
    if is_controlled:
        variance = 0.0  # 완벽하게 통제됨
        status = "Clarity Achieved (1.01% Control)"
    elif min_total < lower_bound or max_total > upper_bound:
        variance = (max_total - min_total) / target_budget * 100
        status = "Chaos Detected (Budget Variance Exceeded)"
    else:
        # 이 경우는 범위가 겹치지만, 최소/최대 값이 통제 범위를 벗어나는 경우
        variance = ((max_total - min_total) / target_budget) * 100
        status = "Warning (Partial Variance)"

    return variance, status