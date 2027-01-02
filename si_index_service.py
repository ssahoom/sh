from typing import Dict, Any

def calculate_si_index(budget_allocated: float, actual_cost: float) -> float:
    """
    SI Index (Stability Index)를 계산하는 핵심 로직.
    재정적 통제감(99% 예산 준수)을 정량적으로 나타냄.
    
    Args:
        budget_allocated: 할당된 총 예산.
        actual_cost: 실제 지출된 비용.
        
    Returns:
        SI Index 값 (0.0 - 100.0). 100.0이 완벽한 통제 상태.
    """
    if budget_allocated <= 0:
        # 0으로 나누는 것 방지 및 유효성 검사
        return 0.0
    
    cost_ratio = actual_cost / budget_allocated
    
    # 통제율 정의: 100% - (초과 비율 * 100)
    # 목표는 99% 통제율을 유지하는 것. 
    # 실제 비용이 예산을 초과할수록 Index는 급격히 하락함.
    
    if cost_ratio <= 1.0:
        # 예산 준수 시: 100% - (초과분 * 100) => 100%가 최대값
        # 예산 대비 사용률이 0.99면 100 - (0.01 * 100) = 99.0
        return 100.0 * (1.0 - cost_ratio)
    else:
        # 예산 초과 시: 통제력 상실. 초과 비율에 비례하여 Index가 급격히 하락.
        # 예시: 1.1배 초과 시 (10% 초과), 통제력은 매우 낮음.
        # 강제적으로 0%에 수렴하도록 설계하여 위험 신호를 명확히 전달.
        return max(0.0, 100.0 * (1.0 - (cost_ratio - 1.0) * 10))

# 이 함수는 순수 로직이므로 테스트 용이성이 높음.