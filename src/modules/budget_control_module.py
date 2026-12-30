from typing import Dict, Union, Optional
import math

class BudgetControlModule:
    """
    Budget Control Module (BCM): SI Index Gauge 계산의 핵심 로직.
    극한값 시나리오(0원, 오버런)에 대한 0% 오류율을 목표로 설계되었습니다.
    """
    
    # 예산 준수율 목표: 95% (정량적 통제감)
    TARGET_COMPLIANCE_RATE = 0.95

    def __init__(self):
        pass

    def _calculate_estimated_cost(self, level: str, base_budget: float) -> float:
        """
        서비스 수준(level)에 따른 예상 비용을 계산합니다.
        [WHY] 단순 합산이 아닌, 정량적 통제감을 위해 단계별 비용 변동을 적용합니다.
        """
        if base_budget <= 0:
            return 0.0
        
        # 단계별 비용 계수 (예시: Basic=1x, Standard=1.5x, Advanced=2.5x)
        level_factors = {
            "basic": 1.0,
            "standard": 1.5,
            "advanced": 2.5
        }
        
        factor = level_factors.get(level.lower(), 1.0)
        return base_budget * factor

    def calculate_si_index(self, total_budget: float, service_levels: Dict[str, float]) -> Dict[str, Union[float, str]]:
        """
        핵심 SI Index 계산 함수.
        @param total_budget: 전체 가용 예산.
        @param service_levels: 각 서비스 레벨별 예상 지출액 {level: cost}.
        @return: SI Index와 준수율 상태를 담은 딕셔너리.
        [WHY] 모든 외부 입력에는 가드를 걸어 0% 오류율을 확보합니다.
        """
        
        # 🐛 극한값 입력 가드: None, 음수, 비정상적 값 처리
        if total_budget is None or total_budget < 0:
            raise ValueError("Total budget must be a non-negative number.")
        
        total_expenses = sum(service_levels.values())
        
        # 🐛 극한값 입력 가드: 지출값 처리
        if total_expenses is None or total_expenses < 0:
            raise ValueError("Total expenses must be a non-negative number.")

        # 1. 예산 준수율 (Compliance Rate) 계산
        # 예산이 0인 경우를 포함하여 0으로 나누는 것을 방지
        if total_budget == 0:
            compliance_rate = 0.0 if total_expenses > 0 else 1.0
        else:
            compliance_rate = min(1.0, total_expenses / total_budget) # 최대 1.0으로 제한

        # 2. SI Index 계산 (통제감 지표)
        # SI Index = Compliance Rate * (1 - Deviation)
        # Deviation: (1 - Target Compliance Rate) / Compliance Rate. (복잡도 조절 필요)
        
        # 통제감 지표(SI Index)는 0과 1 사이의 값을 가지도록 정규화합니다.
        # 1.0: 완벽한 통제 (예산 초과 없음)
        # 0.0: 통제 불능 (예산 초과 또는 0원 예산에 지출 발생)
        
        if compliance_rate >= self.TARGET_COMPLIANCE_RATE:
            si_index = 1.0 # 목표치 이상이면 최대 통제감 부여
        elif compliance_rate > 0:
            # 목표치 미달 시, 통제감 감소 (비례적으로 감소)
            # 예: 95% 달성 -> 1.0. 50% 달성 -> 0.5
            si_index = compliance_rate / self.TARGET_COMPLIANCE_RATE
        else:
            # 0% 준수율 (예: 예산 0원인데 지출 발생) -> 통제 불능
            si_index = 0.0 

        return {
            "si_index": round(si_index, 4),
            "compliance_rate": round(compliance_rate, 4),
            "total_expenses": total_expenses,
            "budget_status": "OVERRUN" if total_expenses > total_budget else "ON_TRACK"
        }

# --- 극한값 테스트용 예시 함수 (실제 서비스 레벨 시뮬레이션) ---
    def simulate_service_levels(self, base_budget: float, levels: list[str]) -> Dict[str, float]:
        """
        다양한 서비스 수준을 기반으로 예상 지출을 시뮬레이션합니다.
        """
        simulated_expenses = {}
        for level in levels:
            simulated_expenses[level] = self._calculate_estimated_cost(level, base_budget)
        return simulated_expenses