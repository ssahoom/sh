from typing import Dict
import numpy as np

# [코다리 주석: WHY - 0.01% 변동성을 99.9% Clarity Score로 매핑하기 위한 핵심 로직 정의]
# $R_{max}$: 허용 가능한 최대 리스크 값. 0.01% 변동성을 고려하여 0.001을 상한선으로 설정합니다.
MAX_ACCEPTABLE_RISK = 0.001 
# $w_{std}$: Std Dev의 가중치. (CDR_Ratio와 동일하게 0.5로 설정하여 가중치 투명성 확보)
W_STD = 0.5
# $w_{cdr}$: CDR_Ratio의 가중치.
W_CDR = 0.5

def calculate_risk_score(std_dev: float, cdr_ratio: float) -> float:
    """
    Std Dev와 CDR_Ratio를 결합하여 단일 리스크 지표를 계산합니다.
    리스크 점수는 0 (완벽한 안정성)에서 1 (최대 리스크) 사이의 값을 가집니다.
    """
    # 1. 가중 평균 리스크 계산
    weighted_risk = (W_STD * std_dev) + (W_CDR * cdr_ratio)
    
    # 2. 정규화 및 클리핑 (투명성 확보)
    # 계산된 리스크가 허용 가능한 최대 리스크를 초과하는 경우, 최대 리스크로 간주합니다.
    risk_score = min(weighted_risk / MAX_ACCEPTABLE_RISK, 1.0)
    
    return risk_score

def calculate_clarity_score(std_dev: float, cdr_ratio: float) -> float:
    """
    리스크 점수를 0.0에서 1.0 사이의 Clarity Score로 변환합니다.
    ClarityScore = 1 - RiskScore.
    """
    risk_score = calculate_risk_score(std_dev, cdr_ratio)
    clarity_score = 1.0 - risk_score
    return clarity_score

# 예시 테스트를 위한 로컬 검증 (테스트 코드로 대체될 예정)
if __name__ == '__main__':
    # 1. 완벽한 안정성 (0.01% 변동성 목표치)
    std_perfect = 0.0001
    cdr_perfect = 0.0001
    score_perfect = calculate_clarity_score(std_perfect, cdr_perfect)
    print(f"Perfect Stability Score: {score_perfect:.4f} (Target: 1.0)")

    # 2. 최대 허용 리스크 (0.01% 변동성 목표치)
    std_max = MAX_ACCEPTABLE_RISK / 2
    cdr_max = MAX_ACCEPTABLE_RISK / 2
    score_max = calculate_clarity_score(std_max, cdr_max)
    print(f"Max Acceptable Risk Score: {score_max:.4f} (Target: 0.5)")
    
    # 3. 초과 리스크 (최대 리스크 1.0 초과)
    std_over = MAX_ACCEPTABLE_RISK * 2
    cdr_over = MAX_ACCEPTABLE_RISK * 2
    score_over = calculate_clarity_score(std_over, cdr_over)
    print(f"Over Risk Score: {score_over:.4f} (Target: 0.0)")