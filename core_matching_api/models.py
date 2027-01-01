from pydantic import BaseModel, Field
from typing import List

# --- 데이터 모델 ---

class UserRequest(BaseModel):
    """
    사용자가 원하는 인테리어 조건 및 예산 제약 조건.
    """
    target_budget: float = Field(..., description="사용자가 허용하는 최대 예산 (원)")
    desired_style: str = Field(..., description="원하는 인테리어 스타일 (예: Minimal, Warm Beige)")
    priority_features: List[str] = Field(default_factory=list, description="중요하게 생각하는 기능 목록 (예: Smart Home, Custom Design)")

class VendorProfile(BaseModel):
    """
    매칭 대상 업체(벤더)의 실제 프로필 및 견적 정보.
    """
    vendor_id: str
    vendor_name: str
    estimated_cost: float = Field(..., description="업체의 최종 견적 비용 (원)")
    design_satisfaction_score: float = Field(..., ge=0.0, le=1.0, description="디자인적 만족도 점수 (0.0~1.0)")
    process_std_dev: float = Field(..., ge=0.0, description="공정별 예상 소요 시간의 표준편차 (낮을수록 예측 가능성 높음)")
    matches_style: bool = Field(..., description="원하는 스타일과 일치하는지 여부")

class MatchResult(BaseModel):
    """
    매칭 결과 객체.
    """
    vendor_id: str
    vendor_name: str
    final_match_score: float = Field(..., description="최종 가중치가 적용된 매칭 점수 (0.0~1.0)")
    budget_adherence_index: float = Field(..., description="예산 통제 지수 (1.0 이상일수록 통제 우수)")
    process_predictability_score: float = Field(..., description="공정 예측 가능성 지수 (1.0 이상일수록 예측 가능 우수)")
    is_recommended: bool = Field(..., description="추천 여부")