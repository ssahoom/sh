# app/budget_controller.py
from typing import Dict, Any
from pydantic import BaseModel

# 💻 코다리: 핵심 원칙 준수. 절대 상수(Hardcode)는 환경 변수나 설정 파일을 통해 주입되어야 하지만,
# 현재 MVP 초기 로직 검증을 위해 여기에 정의합니다.
# MAX_ACCEPTABLE_VARIANCE_RATE = 0.0001 (0.01%)
MAX_ACCEPTABLE_VARIANCE_RATE: float = 0.0001

class FinancialData(BaseModel):
    """
    재정 상태 데이터를 정의합니다.
    """
    budgeted_amount: float
    actual_spent_amount: float

class VarianceStatus(BaseModel):
    """
    SI Index Gauge의 상태를 정의합니다.
    """
    variance_rate: float
    is_in_control: bool
    status_color: str # 'Terracotta Red' 또는 'Sage Green'

def calculate_variance_and_status(data: FinancialData) -> VarianceStatus:
    """
    주어진 재정 데이터로 예산 편차율을 계산하고 통제 상태를 판별합니다.
    SRP 준수: 오직 계산 및 상태 판별에만 집중합니다.
    """
    # 1. 편차율 계산: |실제 지출 - 예산액| / 예산액
    # 예산액이 0일 경우 나눗셈 에러 방지 (가드)
    if data.budgeted_amount <= 0:
        return VarianceStatus(
            variance_rate=0.0, 
            is_in_control=True, 
            status_color="Sage Green" # 예산 설정 안됨 = 통제 가능하다고 가정
        )
        
    variance_rate = abs(data.actual_spent_amount - data.budgeted_amount) / data.budgeted_amount
    
    # 2. 통제 상태 판별
    is_in_control = variance_rate <= MAX_ACCEPTABLE_VARIANCE_RATE
    
    # 3. 상태 컬러 반환 (Designer 계약 준수)
    status_color = "Sage Green" if is_in_control else "Terracotta Red"
    
    return VarianceStatus(
        variance_rate=variance_rate, 
        is_in_control=is_in_control, 
        status_color=status_color
    )

# 💻 코다리 검증: 이 함수는 순수 로직이므로 테스트가 용이합니다.
# 예시 테스트 케이스를 추가하여 코드의 견고성을 확인합니다.
# if __name__ == "__main__":
#     # Case 1: 완벽하게 통제됨 (0.0000)
#     data_ok = FinancialData(budgeted_amount=1000.0, actual_spent_amount=1000.0)
#     status_ok = calculate_variance_and_status(data_ok)
#     print(f"OK Test (0.0%): {status_ok.json()}")
# 
#     # Case 2: 통제 범위 내 (0.00005 < 0.0001)
#     data_close = FinancialData(budgeted_amount=1000.0, actual_spent_amount=1000.005)
#     status_close = calculate_variance_and_status(data_close)
#     print(f"Close Test (OK): {status_close.json()}")
# 
#     # Case 3: 통제 범위 초과 (0.001 > 0.0001) -> Chaos 발생
#     data_fail = FinancialData(budgeted_amount=1000.0, actual_spent_amount=1010.0)
#     status_fail = calculate_variance_and_status(data_fail)
#     print(f"Fail Test (Chaos): {status_fail.json()}")