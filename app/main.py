from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import time
from typing import List, Dict

# --- 1. Data Models (Pydantic Schema) ---
# TSD V1.0에 정의된 핵심 모델을 기반으로 정의합니다.
class UserProfile(BaseModel):
    """사용자 프로필 정보. (요구사항 정의에 따라 최소화)"""
    user_id: int
    desired_style: str
    budget_range: float
    location: str

class InteriorItem(BaseModel):
    """매칭 대상 인테리어 아이템 정보."""
    item_id: int
    style: str
    estimated_cost: float
    metadata: Dict

class MatchResult(BaseModel):
    """매칭 결과. Core Matching API의 최종 응답 구조."""
    match_score: float
    predicted_budget_deviation_risk: float  # 핵심 지표
    matched_items: List[InteriorItem]
    total_estimated_cost: float

# --- 2. Core Logic Service Placeholder ---
# 실제 DB/ML 로직이 들어갈 서비스 레이어입니다.
class CoreMatchingService:
    """
    Core Matching API의 핵심 로직을 담당하는 서비스.
    P95 < 300ms를 만족시키기 위해 고효율 알고리즘이 필요합니다.
    """
    def __init__(self):
        # 실제 DB 세션 및 연결 풀 관리는 여기에 들어갑니다.
        pass

    def calculate_match_score(self, user: UserProfile, items: List[InteriorItem]) -> float:
        """
        사용자와 아이템 간의 매칭 점수를 계산합니다. (Dummy implementation)
        """
        # TODO: 실제 알고리즘 구현 (스타일 일치, 위치 근접도 등)
        return sum([1 for item in items if item.style == user.desired_style]) / len(items) if items else 0.0

    def calculate_budget_deviation_risk(self, user: UserProfile, matched_items: List[InteriorItem]) -> float:
        """
        핵심 지표: 사용자의 예산 범위 대비 예상 지출의 편차 위험도를 계산합니다.
        (0.0 = 완벽 통제, 1.0 = 통제 불능)
        """
        total_cost = sum(item.estimated_cost for item in matched_items)
        
        # 예산 통제 지수(BDI)를 활용한 위험도 계산 로직 (TSD 참조)
        # (Total Cost / User Budget Range) - 1.0 을 기반으로 정규화
        if user.budget_range == 0:
            return 1.0 # 예산 범위가 없으면 위험도 100%
        
        deviation_ratio = (total_cost / user.budget_range) - 1.0
        
        # 위험도를 0.0에서 1.0 사이로 클램핑합니다.
        return max(0.0, min(1.0, deviation_ratio * 0.5 + 0.1)) # 0.1은 최소 기본 위험도

    def perform_matching(self, user: UserProfile, available_items: List[InteriorItem]) -> MatchResult:
        """
        전체 매칭 프로세스를 실행합니다.
        """
        start_time = time.perf_counter()
        
        # 1. 매칭 점수 계산
        match_score = self.calculate_match_score(user, available_items)
        
        # 2. 가상 매칭 결과 선정 (최적화된 쿼리 결과를 시뮬레이션)
        # TODO: 실제 서비스에서는 가장 높은 match_score를 가진 항목들을 필터링합니다.
        matched_items = available_items[:3] if available_items else []
        
        # 3. 예산 위험도 계산 (핵심!)
        budget_risk = self.calculate_budget_deviation_risk(user, matched_items)
        
        # 4. 총 비용 계산
        total_cost = sum(item.estimated_cost for item in matched_items)
        
        end_time = time.perf_counter()
        latency_ms = (end_time - start_time) * 1000
        
        # 성능 검증 (Self-Verification Check)
        if latency_ms > 300:
             print(f"⚠️ Warning: Latency exceeded target: {latency_ms:.2f}ms")

        return MatchResult(
            match_score=match_score,
            predicted_budget_deviation_risk=budget_risk,
            matched_items=matched_items,
            total_estimated_cost=total_cost
        )

# --- 3. FastAPI Application Setup ---
app = FastAPI(
    title="SH Core Matching API",
    description="인테리어 매칭 및 예산 통제 시스템 (P95 < 300ms 목표)"
)

matching_service = CoreMatchingService()

@app.post("/api/v1/match", response_model=MatchResult)
async def match_interior(user: UserProfile, available_items: List[InteriorItem]):
    """
    사용자 프로필과 사용 가능한 아이템 목록을 받아 매칭 및 예산 위험도를 반환합니다.
    """
    try:
        result = matching_service.perform_matching(user, available_items)
        return result
    except Exception as e:
        # 외부 입력(API 호출)에 대한 가드 처리 (Robustness)
        raise HTTPException(status_code=500, detail=f"Matching process failed: {str(e)}")

# Health Check Endpoint (Structural Stability Check)
@app.get("/health")
async def health_check():
    """시스템 상태를 확인합니다."""
    return {"status": "ok", "service": "CoreMatchingAPI"}