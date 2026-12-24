from typing import List, Optional
from pydantic import BaseModel, Field

# SI Index Gauge Input Schema
class RiskInput(BaseModel):
    project_cost: float = Field(..., description="프로젝트의 총 예상 비용")
    actual_spend: float = Field(0.0, description="현재까지 실제 지출된 비용")
    risk_factors: List[str] = Field(default_factory=list, description="주요 리스크 요인 목록 (예: '견적 불일치', '변수 증가')")

# SI Index Gauge Output Schema
class RiskScoreOutput(BaseModel):
    risk_score: float = Field(..., description="0.0에서 1.0 사이의 리스크 점수. 낮을수록 통제됨.")
    status: str = Field(..., description="리스크 상태: 'Chaos' 또는 'Clarity'.")
    variance_percent: float = Field(..., description="예상 대비 실제 지출의 오차율 (%)")
    message: Optional[str] = Field(None, description="상태에 대한 상세 설명")