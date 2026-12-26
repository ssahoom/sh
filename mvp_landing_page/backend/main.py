from fastapi import FastAPI
from si_logic import calculate_si_index_state
import time

from si_logic import calculate_si_index_state\n\napp = FastAPI()

# SI Index Gauge 상태를 반환하는 엔드포인트
@app.get("/api/si-gauge/status")
def get_si_gauge_status(budget_variance: float = 0.00005):
    """
    실시간 예산 통제 상태를 계산하고 반환합니다.
    P95 < 300ms 목표를 위해 로직은 최대한 가볍게 유지합니다.
    """
    # 로직 실행 시간 측정 (성능 검증을 위해)
    start_time = time.time()
    
    # 핵심 USP 로직 실행
    status_data = calculate_si_index_state(budget_variance)
    
    end_time = time.time()
    response_time = (end_time - start_time) * 1000 # ms
    
    # 검증용 응답에 응답 시간을 포함 (테스트 환경에서 성능 모니터링 가능)
    status_data["response_time_ms"] = round(response_time, 2)
    
    return status_data