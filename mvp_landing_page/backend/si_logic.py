from typing import Dict, Any

# 0.01% 예산 초과 통제 로직을 담당하는 모듈
def calculate_si_index_state(budget_variance: float) -> Dict[str, Any]:
    """
    예산 편차율을 기반으로 SI Index Gauge의 상태를 계산합니다.

    Args:
        budget_variance: 실제 예산 대비 편차율 (0.01% 이하가 이상적)

    Returns:
        상태 정보 딕셔너리 (status: 'Chaos' | 'Clarity' | 'Transition', index_value: float)
    """
    # 0.01% = 0.0001
    MAX_ACCEPTABLE_VARIANCE = 0.0001 

    if budget_variance <= MAX_ACCEPTABLE_VARIANCE:
        # 예산 통제 완벽 달성 (Clarity)
        return {
            "status": "Clarity",
            "index_value": 100.0,
            "message": "완벽 통제: 예산 편차율 0.01% 이내."
        }
    elif budget_variance < 0.005: # 예시로 0.5% 이내를 Transition으로 설정
        # 통제 과정 중 (Transition)
        return {
            "status": "Transition",
            "index_value": 50.0,
            "message": "통제 과정 중: 예산 편차율 관리 필요."
        }
    else:
        # 예산 초과 위험 (Chaos)
        return {
            "status": "Chaos",
            "index_value": 0.0,
            "message": "위험 구간: 예산 초과 확률 증가."
        }

# 테스트 로직 (예: 0.00005 -> Clarity)
# print(calculate_si_index_state(0.00005)) 
# 테스트 로직 (예: 0.001 -> Chaos)
# print(calculate_si_index_state(0.001))