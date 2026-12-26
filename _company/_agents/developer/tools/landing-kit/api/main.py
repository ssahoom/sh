from fastapi import FastAPI
from pydantic import BaseModel
import time
import random

# ⚙️ 데이터 모델 정의: SI Index Gauge 상태
class GaugeStatus(BaseModel):
    """현재 예산 통제 상태와 관련 지표를 반환합니다."""
    is_controlled: bool  # 통제 상태 (Clarity: True, Chaos: False)
    budget_deviation_percent: float  # 예산 편차율 (%)
    si_index_value: float  # SI 지수 (0.0 ~ 1.0)
    timestamp: str

# 🚀 FastAPI 인스턴스 초기화
app = FastAPI(title="SH SI Gauge API")

# 🎯 핵심 로직: 예산 통제 상태 시뮬레이션
# 이 함수는 P95 < 300ms를 목표로 설계되어야 합니다.
def calculate_control_status(deviation: float) -> tuple[bool, float, float]:
    """
    편차율을 기반으로 통제 상태를 계산합니다.
    0.01% 초과 통제 핵심 USP를 구현합니다.
    """
    # 0.01% 이내면 완벽 통제 (Clarity)
    if deviation <= 0.01:
        is_controlled = True
        si_index = 1.0
    # 통제 가능 범위 (Transition)
    elif deviation <= 5.0:
        is_controlled = False
        si_index = 0.5 + (deviation / 10.0)
    # 통제 불능 (Chaos)
    else:
        is_controlled = False
        si_index = 0.0
        
    return is_controlled, deviation, si_index

@app.get("/api/gauge/status", response_model=GaugeStatus)
async def get_gauge_status():
    """
    현재 SI Gauge의 상태와 지표를 반환합니다.
    실제 서비스에서는 외부 DB/분석 엔진과 연동됩니다.
    """
    start_time = time.time()
    
    # 🧪 시뮬레이션: 랜덤 데이터 생성 (Chaos <-> Clarity 전환 테스트용)
    # 0.01% ~ 10% 사이에서 편차율을 무작위로 생성합니다.
    simulated_deviation = random.uniform(0.005, 10.0) 
    
    # 📈 핵심 로직 실행
    is_controlled, final_deviation, si_index = calculate_control_status(simulated_deviation)
    
    # ⏳ 성능 검증 지점: API 응답 시간 측정
    end_time = time.time()
    response_time_ms = (end_time - start_time) * 1000
    
    # 🐛 디버깅: 응답 시간을 로그로 남깁니다. (실제 환경에서는 Prometheus/Grafana 사용)
    print(f"--- API Performance Check: Response time: {response_time_ms:.2f}ms ---")
    
    # ✅ 최종 데이터 반환
    return GaugeStatus(
        is_controlled=is_controlled,
        budget_deviation_percent=final_deviation,
        si_index_value=si_index,
        timestamp=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    )

# 🛠️ 테스트 실행을 위한 스크립트 (개발용)
# 이 파일이 실제 운영 환경에 배포되기 전까지 개발자가 로컬에서 테스트할 수 있게 합니다.
if __name__ == "__main__":
    import uvicorn
    print("Starting FastAPI server on http://127.0.0.1:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)