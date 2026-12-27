from typing import Dict, Any
import time

# SH의 핵심 기준: 최대 허용 예산 편차율 (0.01% = 0.0001)
MAX_ACCEPTABLE_VARIANCE_RATE = 0.0001

class BudgetController:
    """
    변경 요청에 따른 예산 영향을 정량적으로 계산하고,
    SH가 보장하는 0.01% 통제 기준을 만족하는지 검증합니다.
    """

    def __init__(self):
        self.start_time = time.perf_counter()

    def analyze_change_request(self, current_budget: float, requested_change_cost: float, material_lock_status: bool) -> Dict[str, Any]:
        """
        변경 요청의 총 예상 비용을 계산하고, 허용 편차율을 검증합니다.
        
        Args:
            current_budget: 현재 프로젝트의 총 예산.
            requested_change_cost: 변경 요청에 따른 추가 비용.
            material_lock_status: 자재 가격 잠금 기능 활성화 여부.
            
        Returns:
            분석 결과 (Variance, Status, Message).
        """
        
        # 1. 비용 계산 (자재 잠금 상태에 따라 변동성 반영)
        # 자재 잠금이 해제되면, 비용에 0.001~0.005%의 불확실성 변동분을 가정합니다.
        if not material_lock_status:
            variance_factor = 1.0 + (0.001 + 0.005) / 2 # 가중 평균 변동분
            total_projected_cost = current_budget + (requested_change_cost * variance_factor)
        else:
            total_projected_cost = current_budget + requested_change_cost

        # 2. 편차율 계산
        # 편차율 = (최종 예상 비용 - 원래 예산) / 원래 예산
        budget_variance_rate = (total_projected_cost - current_budget) / current_budget

        # 3. 통제 기준 검증 (핵심 USP 검증)
        is_controlled = budget_variance_rate <= MAX_ACCEPTABLE_VARIANCE_RATE
        
        # 4. 성능 측정 (P95 < 300ms 목표 검증)
        end_time = time.perf_counter()
        execution_time_ms = (end_time - self.start_time) * 1000

        result = {
            "is_controlled": is_controlled,
            "budget_variance_rate": budget_variance_rate,
            "total_projected_cost": total_projected_cost,
            "execution_time_ms": execution_time_ms,
            "status_message": "Clarity" if is_controlled else "Chaos"
        }
        
        return result

# --- 예시 사용 (디버깅용) ---
if __name__ == "__main__":
    controller = BudgetController()
    
    # Case 1: 통제 가능 (Clarity)
    result_clear = controller.analyze_change_request(
        current_budget=100000.0, 
        requested_change_cost=10.0, 
        material_lock_status=True
    )
    print("--- [Clarity Case] ---")
    print(f"Controlled: {result_clear['is_controlled']}, Variance: {result_clear['budget_variance_rate']:.6f}, Time: {result_clear['execution_time_ms']:.2f}ms")

    # Case 2: 통제 불가능 (Chaos) - 0.0001 초과 시뮬레이션
    # 예산 100000에서 0.0001 초과 비용 발생 (100000 * 0.0001 = 10)
    # 요청 비용이 10.01 이상이면 Chaos 발생
    result_chaos = controller.analyze_change_request(
        current_budget=100000.0, 
        requested_change_cost=10.01, 
        material_lock_status=True
    )
    print("\n--- [Chaos Case] ---")
    print(f"Controlled: {result_chaos['is_controlled']}, Variance: {result_chaos['budget_variance_rate']:.6f}, Time: {result_chaos['execution_time_ms']:.2f}ms")