from typing import Dict, Any
import numpy as np

def calculate_clarity_score(std_dev: float, cdr_ratio: float, budget_deviation: float) -> float:
    """
    Core Matching API의 핵심 로직.
    표준편차(StdDev), CDR Ratio, 실제 예산 편차를 기반으로 Clarity Score를 계산합니다.
    Clarity Score는 0 (Chaos)에서 100 (Clarity) 사이의 값을 가집니다.

    Args:
        std_dev: 데이터의 표준편차. 값이 작을수록 안정적입니다.
        cdr_ratio: 계약 대비 실제 소비 비율. 1에 가까울수록 효율적입니다.
        budget_deviation: 실제 예산 초과/절감 비율 (0.01% 초과가 경계값입니다).

    Returns:
        Clarity Score (0.0 ~ 100.0).
    """
    
    # 1. 안정성 지표 (Std Dev 기반)
    # StdDev가 0에 가까울수록 높은 안정성 점수 획득.
    # Max_std_dev를 임의로 1.0으로 가정하고 역비례 가중치를 부여합니다.
    stability_score = max(0.0, 100.0 * (1.0 - std_dev / 1.0)) 
    
    # 2. 효율성 지표 (CDR Ratio 기반)
    # CDR Ratio가 1.0에 가까울수록 높은 효율성 점수 획득.
    # 최소 효율성 기준 (예: 0.8)을 설정하여 점수 하한을 보장합니다.
    efficiency_score = min(100.0, 100.0 * cdr_ratio / 0.8)
    
    # 3. 위험 지표 (Budget Deviation 기반) - 경계값 검증 핵심
    # 0.01% (0.0001)를 초과하면 위험도가 급격히 증가하여 Clarity Score를 하락시킵니다.
    # 경계값 (0.0001)을 기준으로 지수 함수적으로 페널티를 부여합니다.
    # 편차가 0일 때는 페널티가 없어야 합니다.
    if budget_deviation > 0.0001:
        # 경계값 초과 시 급격한 페널티 적용 (예: 100에서 0으로 떨어지는 속도)
        penalty_factor = 1.0 / (1.0 + 1000 * (budget_deviation - 0.0001))
        risk_score = 0.05 * penalty_factor  # 최대 5%의 위험 점수 반영
    else:
        risk_score = 1.0 # 경계값 이하일 때는 위험 점수 반영 없음 (100% 유지)
        
    # 최종 Clarity Score 통합 (가중치: 안정성 50%, 효율성 40%, 위험 10%)
    clarity_score = (
        (stability_score * 0.5) + 
        (efficiency_score * 0.4) + 
        (risk_score * 10.0)
    )
    
    # 최종적으로 0~100 범위로 클리핑
    return max(0.0, min(100.0, clarity_score))