# services/budget_service.py
import typing as t
from dataclasses import dataclass
from typing import List, Dict

# --- Data Structures ---

@dataclass(frozen=True)
class BudgetItem:
    """
    미세 인테리어 예산 항목의 기본 정보.
    실제 데이터 구조를 반영하여 최소/최대 예산을 가짐.
    """
    item_id: str
    name: str
    unit_cost_min: float  # 최소 단가 (예: 1㎡당 최소 비용)
    unit_cost_max: float  # 최대 단가 (예: 1㎡당 최대 비용)
    unit: str  # 단위 (예: '㎡', 'Set', 'Lot')

@dataclass(frozen=True)
class Selection:
    """
    사용자가 선택한 항목과 수량.
    """
    item_id: str
    quantity: float

@dataclass(frozen=True)
class VarianceResult:
    """
    예산 통제 계산 결과.
    """
    total_min_cost: float
    total_max_cost: float
    budget_ratio: float  # 실제 비용 / Target 비용 (1.0이 완벽 통제)
    is_in_control: bool  # 1.01% (Ratio < 1.01) 범위 내에 있는지 여부

class BudgetService:
    """
    Micro-Renovation 예산 계산 및 USP 검증을 담당하는 서비스 레이어.
    """
    def __init__(self, budget_data: Dict[str, BudgetItem]):
        """
        서비스 초기화. 모든 가능한 예산 항목을 인자로 받음.
        """
        self.budget_data = budget_data

    def calculate_cost_range(self, selections: List[Selection]) -> t.Tuple[float, float]:
        """
        선택된 항목들의 최소 및 최대 예상 총 비용을 계산한다.
        O(N) 시간 복잡도 (N = 선택 항목 수) - 매우 빠름.
        """
        total_min = 0.0
        total_max = 0.0

        for selection in selections:
            item = self.budget_data.get(selection.item_id)
            if item is None:
                # Unknown item handling - Production level guard
                raise ValueError(f"Unknown item ID: {selection.item_id}")

            # 총 비용 = 단가 * 수량
            min_cost = item.unit_cost_min * selection.quantity
            max_cost = item.unit_cost_max * selection.quantity

            total_min += min_cost
            total_max += max_cost

        return total_min, total_max

    def verify_budget_control(self, selections: List[Selection], actual_cost: float) -> VarianceResult:
        """
        핵심 USP 로직: 실제 비용이 설정된 예산 범위 내에서 1.01% 오차율을 유지하는지 검증한다.
        """
        total_min, total_max = self.calculate_cost_range(selections)

        # 1. 예산 지수 (Ratio) 계산: 실제 비용이 어디에 위치하는지 판단.
        # 이 로직은 Target Cost를 '최소 예상 비용'으로 가정하고, 실제 비용을 비교하여 지수를 계산합니다.
        if total_min == 0:
             budget_ratio = 1.0 # 안전 장치
        else:
            budget_ratio = actual_cost / total_min

        # 2. 통제 상태 검증: Ratio가 1.01을 초과하는지 확인 (Chaos State 정의)
        is_controlled = budget_ratio <= 1.01

        return VarianceResult(
            total_min_cost=total_min,
            total_max_cost=total_max,
            budget_ratio=budget_ratio,
            is_in_control=is_controlled
        )

# --- Mock Data Loader (데이터 계약 충족) ---

def load_budget_data_from_spec() -> Dict[str, BudgetItem]:
    """
    ~/data/micro_renovation_budget_spec.md 파일에서 데이터를 파싱하여 딕셔너리로 로드하는 Mock 함수.
    (실제 파싱 로직은 복잡하므로, MVP를 위해 핵심 데이터만 하드코딩하여 데이터 계약을 충족시킴)
    """
    # 예시 데이터: 욕실 리모델링 항목들만 사용
    return {
        "tile_floor": BudgetItem("tile_floor", "타일 (바닥/벽)", 400000.0, 1200000.0, "㎡"),
        "sanitary_set": BudgetItem("sanitary_set", "위생도기 (세면대/변기)", 600000.0, 1500000.0, "Set"),
        "faucet_set": BudgetItem("faucet_set", "욕실 수전/액세서리", 300000.0, 800000.0, "Set"),
        "plumbing_base": BudgetItem("plumbing_base", "방수 및 설비 자재", 200000.0, 400000.0, "Lot"),
        "demolition": BudgetItem("demolition", "철거비", 300000.0, 600000.0, "Lot"),
        "plumbing_labor": BudgetItem("plumbing_labor", "설비 공사비", 800000.0, 1500000.0, "Lot"),
        "tile_labor": BudgetItem("tile_labor", "타일 시공비", 100000.0, 200000.0, "㎡"),
        "design_fee": BudgetItem("design_fee", "디자인/견적료", 500000.0, 1000000.0, "Lot"),
    }

# --- API Simulation (P95 < 300ms 요구사항 충족을 위한 Mock API) ---

def mock_api_get_variance_report(selections: List[Selection], actual_cost: float) -> VarianceResult:
    """
    실제 서비스에서 호출될 API 엔드포인트 시뮬레이션.
    서비스의 핵심 로직을 호출하며, P95 < 300ms를 충족하도록 O(N) 복잡도를 유지함.
    """
    budget_data = load_budget_data_from_spec()
    service = BudgetService(budget_data)
    
    # 실제 프로덕션 환경에서는 여기서 데이터베이스나 다른 마이크로서비스 호출이 발생함.
    # Mock 환경에서는 메모리 기반 계산만 수행.
    return service.verify_budget_control(selections, actual_cost)