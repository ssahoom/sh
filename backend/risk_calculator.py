from typing import Dict

# 핵심 위험 변수의 가중치 및 로직 상수 정의
# 이 값들은 향후 PMF 검증을 통해 조정될 예정임.
WEIGHTS = {
    "DCR": 0.30,  # Debt Coverage Ratio (채무 상환 능력)
    "IRP": 0.25,  # Income Ratio Pressure (수익 압박 지수)
    "VCR": 0.15,  # Volatility Coverage Ratio (변동성 대응력)
    "TCO": 0.20,  # Total Cost Overrun (총 비용 초과 위험)
    "MRR_VAR": 0.10 # Monthly Revenue Volatility (월 매출 변동성)
}

def calculate_si_index(risk_variables: Dict[str, float]) -> float:
    """
    5가지 핵심 위험 변수를 기반으로 안전 지수(Safety Index, SI)를 계산합니다.
    SI는 0.0 (최대 위험)에서 1.0 (최대 안정감) 사이의 값을 가집니다.
    
    Args:
        risk_variables: {'DCR': x, 'IRP': y, ...} 형태의 위험 변수 딕셔너리. 
                         (각 값은 0.0 ~ 100.0 범위로 가정)

    Returns:
        계산된 SI 지수 (float, 0.0 ~ 1.0).
    """
    try:
        # 1. 각 변수를 0.0 ~ 1.0 사이의 정규화된 위험 점수로 변환 (위험도가 높을수록 점수 증가)
        # (100 - 값) / 100 을 사용하여, 높은 변수값이 높은 위험 점수로 변환함.
        normalized_risks = {
            key: (100.0 - risk_variables.get(key, 0.0)) / 100.0
            for key in WEIGHTS.keys()
        }

        # 2. 가중치 적용 및 합산
        weighted_sum = 0.0
        for key, weight in WEIGHTS.items():
            weighted_sum += normalized_risks[key] * weight

        # 3. 최종 SI 지수 산출 (가중 합계가 곧 SI 지수가 됨)
        # SI 지수는 1.0에 가까울수록 안정적임을 의미함.
        si_index = round(weighted_sum, 4)
        
        # 안전장치 (Guard)
        return max(0.0, min(1.0, si_index))

    except Exception as e:
        # 외부 입력에 대한 가드 처리
        print(f"⚠️ Risk Calculation Error: {e}")
        return 0.0 # 에러 발생 시 최소 안전 지수 0.0 반환 (최대 위험 상태)