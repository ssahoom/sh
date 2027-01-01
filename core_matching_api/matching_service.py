from .models import UserRequest, VendorProfile, MatchResult
import math

class MatchingService:
    """
    SH의 핵심 가치(Predictable Stability)를 반영하여 벤더와 사용자를 매칭하는 서비스 로직.
    """

    @staticmethod
    def calculate_budget_adherence_index(target_budget: float, estimated_cost: float) -> float:
        """
        [BAI] 예산 통제 지수 계산.
        최종견적/최초예산의 역수. 1.0에 가까울수록 통제 우수.
        비용이 0인 경우를 방지하고, 예산 초과 시 페널티를 적용합니다.
        """
        if estimated_cost <= 0:
            return 0.0
        
        # BAI = Target / Cost. 목표 예산 대비 비용의 비율.
        bai = target_budget / estimated_cost
        
        # 최대 점수가 1.0을 넘지 않도록 보정하거나, 혹은 초과 비용에 대한 페널티를 주어
        # 통제감이 중요한 타겟에 맞춰 조정합니다. 여기서는 1.0을 기준으로 점수를 부여합니다.
        return max(0.0, min(bai, 2.0)) # 최대 2.0까지는 허용하되, 0 미만은 0

    @staticmethod
    def calculate_process_predictability_score(std_dev: float) -> float:
        """
        [PPS] 공정 예측 가능성 지수 계산.
        표준편차(변동성)가 낮을수록 점수가 높습니다.
        """
        if std_dev == 0.0:
            return 1.0 # 완벽하게 예측 가능
        
        # PPS = 1 / StdDev. 표준편차가 낮을수록 PPS는 높아집니다.
        # 이 지표를 정규화하여 0~1 범위 내로 제한합니다.
        # 예시: std_dev가 1.0일 때 1.0 점수를 받도록 설계.
        return 1.0 / (1.0 + std_dev) # 스케일링을 통해 점수를 0~1로 제한 (std_dev 0 -> 1.0)

    @staticmethod
    def match_vendor(user_request: UserRequest, vendor_profile: VendorProfile) -> MatchResult:
        """
        사용자 요청과 벤더 프로필을 기반으로 최종 매칭 점수를 산출합니다.
        가중치: 만족도 (0.4) + 효율성 (0.6)
        효율성 = (BAI + PPS) / 2 (평균)
        """
        # 1. 지표 계산
        bai = MatchingService.calculate_budget_adherence_index(user_request.target_budget, vendor_profile.estimated_cost)
        pps = MatchingService.calculate_process_predictability_score(vendor_profile.process_std_dev)

        # 2. 효율성 점수 (Efficiency Score) 계산
        # BAI와 PPS는 각각 0~1 범위로 정규화되어야 정확한 가중치 적용이 가능합니다.
        # BAI는 2.0까지 허용했지만, 가중치 적용 시 1.0 기준으로 정규화합니다.
        normalized_bai = min(bai, 1.0)
        efficiency_score = (normalized_bai + pps) / 2.0 # BAI와 PPS의 평균

        # 3. 최종 매칭 점수 계산 (Weighted Sum)
        # 만족도 (0.4) + 효율성 (0.6)
        final_score = (0.4 * vendor_profile.design_satisfaction_score) + \
                      (0.6 * efficiency_score)

        # 4. 추천 여부 결정 (임계값 0.75 설정)
        is_recommended = final_score >= 0.75

        return MatchResult(
            vendor_id=vendor_profile.vendor_id,
            vendor_name=vendor_profile.vendor_name,
            final_match_score=round(final_score, 4),
            budget_adherence_index=round(bai, 4),
            process_predictability_score=round(pps, 4),
            is_recommended=is_recommended
        )