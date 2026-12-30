from typing import Optional

def calculateSIIndex(budget: Optional[float], expenditure: Optional[float]) -> float:
    """
    예산 통제 모듈 (BCM)의 핵심 로직. 
    SI Index (System Integrity Index)를 계산하여 '예측 가능한 통제감(Clarity)'을 수치화한다.
    Clarity가 높을수록 (1.0에 가까울수록) 예산 통제가 잘되고 있다는 의미이다.
    """
    
    # 입력값 누락 방어 (가드 로직)
    if budget is None or expenditure is None:
        raise ValueError("Budget and expenditure inputs must not be None.")

    # 음수 입력 방어
    if budget < 0 or expenditure < 0:
        raise ValueError("Budget and expenditure must be non-negative.")

    # 극한값 1: 예산이 0원인 경우
    if budget == 0.0:
        if expenditure == 0.0:
            # 예산 0원, 지출 0원: 완벽한 통제감 (1.0)
            return 1.0
        else:
            # 예산 0원, 지출 > 0: 통제 불가능 (0.0)
            return 0.0

    # 극한값 2: 예산 초과 (Chaos 발생)
    if expenditure > budget:
        # 오버런 비율을 계산하고, 통제감이 급격히 떨어지도록 조정.
        # SI Index는 0 미만이 될 수 없으므로, 최소값 0.0으로 강제 클램핑.
        overrun_ratio = (expenditure - budget) / budget
        # SI Index = 1 - (오버런 비율 * 2). 오버런이 심하면 0에 가깝게.
        return max(0.0, 1.0 - (overrun_ratio * 2))

    # 일반적인 경우: 예산 내 지출 (Clarity 유지)
    # 남은 예산 비율을 기반으로 통제감 계산.
    remaining_ratio = (budget - expenditure) / budget
    return max(0.0, remaining_ratio)

# self-validation check (실행 시 예외 발생 여부 확인)
try:
    calculateSIIndex(100.0, 50.0)
    calculateSIIndex(0.0, 0.0)
    calculateSIIndex(0.0, 10.0)
    calculateSIIndex(50.0, 100.0)
    print("BCM 로직 기본 검증 통과.")
except Exception as e:
    print(f"BCM 로직 자체 검증 실패: {e}")