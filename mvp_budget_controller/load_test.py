from locust import HttpUser, task, between
import random

class BudgetControllerUser(HttpUser):
    """
    예산 통제 API를 호출하는 사용자 모델.
    """
    wait_time = between(0.1, 0.5) # 요청 간 대기 시간 (초)

    def on_start(self):
        # 테스트 시 사용할 임의의 데이터 생성 (Researcher 데이터 범위 기반)
        # 예시 데이터: 자재비 (200-600), 시공비 (300-800), 부대비 (50-150)
        self.inputs = {
            "material_cost_range": (random.randint(200, 600), random.randint(200, 600)),
            "labor_cost_range": (random.randint(300, 800), random.randint(300, 800)),
            "contingency_cost_range": (random.randint(50, 150), random.randint(50, 150)),
            "target_budget": 1000 # 목표 예산 1000만원으로 고정
        }

    @task
    def check_budget(self):
        """
        실제 API 엔드포인트를 호출하여 응답 시간 측정.
        """
        payload = {
            "material_cost_range": self.inputs["material_cost_range"],
            "labor_cost_range": self.inputs["labor_cost_range"],
            "contingency_cost_range": self.inputs["contingency_cost_range"],
            "target_budget": self.inputs["target_budget"]
        }
        # API 호출
        self.client.post("/api/v1/check_budget_control", json=payload)