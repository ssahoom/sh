from typing import Dict, Any, List

# MAX_ACCEPTABLE_VARIANCE_RATE = 0.0001 (0.01%) 로 확정된 비즈니스 계약 준수
MAX_ACCEPTABLE_VARIANCE_RATE: float = 0.0001

class BudgetController:
    """
    SH의 핵심 USP인 예산 통제 로직을 관리하는 컨트롤러.
    모든 계산은 단일 책임 원칙(SRP)에 따라 이 클래스에 캡슐화된다.
    """

    def __init__(self, project_budget: float, current_spend: float, estimated_variance: float = 0.0):
        """
        초기 예산 및 현재 지출 상태를 설정합니다.
        :param project_budget: 전체 프로젝트 예산 (원).
        :param current_spend: 현재까지 지출된 금액 (원).
        :param estimated_variance: 추정되는 변동 금액 (원).
        """
        if project_budget <= 0 or current_spend < 0:
            raise ValueError("Budget and spend must be non-negative.")
            
        self.project_budget = project_budget
        self.current_spend = current_spend
        self.estimated_variance = estimated_variance

    def calculate_budget_variance_rate(self) -> float:
        """
        현재 예산 대비 총 변동률(Variance Rate)을 계산합니다.
        변동률 = (현재 지출 + 추정 변동) / 전체 예산
        """
        total_projected_cost = self.current_spend + self.estimated_variance
        
        if self.project_budget == 0:
            return float('inf') if total_projected_cost > 0 else 0.0
            
        return total_projected_cost / self.project_budget

    def check_budget_control(self) -> bool:
        """
        계산된 변동률이 SH가 보장하는 최대 허용치(0.0001)를 초과하는지 검증합니다.
        이 함수는 시스템의 핵심 신뢰성(Clarity)을 결정합니다.
        """
        variance_rate = self.calculate_budget_variance_rate()
        
        # 편차율이 0.0001 이하일 때만 통제(Control) 상태로 간주합니다.
        return variance_rate <= MAX_ACCEPTABLE_VARIANCE_RATE

    def get_status_message(self) -> Dict[str, Any]:
        """
        현재 예산 상태를 요약한 데이터를 반환합니다.
        """
        variance_rate = self.calculate_budget_variance_rate()
        is_controlled = self.check_budget_control()
        
        return {
            "variance_rate": round(variance_rate, 8),
            "is_controlled": is_controlled,
            "message": "예산 통제 상태가 안정적입니다." if is_controlled else "예산 초과 위험 감지 (Chaos 상태)"
        }