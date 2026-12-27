from pydantic import BaseModel, Field
from typing import Optional

class BudgetStatus(BaseModel):
    """
    Premium Tier 예산 통제 시스템의 실시간 상태 지표.
    0.01% 편차율 목표를 시각화하고 관리하는 핵심 데이터 모델.
    """
    budget_utilization_rate: float = Field(
        ..., 
        description="현재까지 사용된 예산 대비 총 예산의 비율 (0.0 ~ 1.0)"
    )
    deviation_rate: float = Field(
        ..., 
        description="예산 설정 대비 실제 사용 편차율. 목표는 0.0001 (0.01%) 이내 유지."
    )
    stability_index: float = Field(
        ..., 
        description="예산 사용 패턴의 안정성 지수 (100% 이상 목표). 지수가 낮으면 위험."
    )
    risk_index: float = Field(
        ..., 
        description="예산 초과 위험을 나타내는 지수. 임계값 관리가 필요함."
    )
    average_daily_spend: float = Field(
        ..., 
        description="일일 평균 지출 금액 (KRW)."
    )
    budget_lock_status: str = Field(
        ..., 
        description="예산 잠금 상태 ('LOCKED' 또는 'ACTIVE')."
    )
    last_updated_at: str = Field(
        ..., 
        description="데이터가 최종 업데이트된 시각 (ISO 8601 형식)."

class BudgetUpdate(BaseModel):
    """
    예산 변경 또는 새로운 지출 기록을 API를 통해 전송할 때 사용되는 데이터 모델.
    """
    transaction_amount: float = Field(..., description="새로운 지출 금액.")
    timestamp: str = Field(..., description="지출 발생 시각.")
    is_budget_adjustment: bool = Field(False, description="예산 조정 여부.")
    new_budget_limit: Optional[float] = Field(None, description="예산 상한선 변경 시.")