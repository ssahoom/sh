import time
import asyncio
import random
from typing import List, Dict

# 가상의 DB 클라이언트 및 API 호출 함수 (실제 구현은 별도 모듈에 있다고 가정)
async def insert_log_to_db(log_data: Dict) -> bool:
    """
    가상의 로그 삽입 함수. 실제로는 FastAPI/Aiohttp를 통해 백엔드 API를 호출합니다.
    성능 검증을 위해 의도적으로 지연 시간을 부여합니다.
    """
    # High-throughput 환경 시뮬레이션: 5ms ~ 20ms의 DB 처리 지연
    delay = random.uniform(0.005, 0.020)
    await asyncio.sleep(delay)
    
    # 데이터 일관성 검증 로직 (가정)
    if log_data.get("event_type") == "conversion" and log_data.get("value") is None:
        print(f"⚠️ [CONSISTENCY FAIL] Conversion event missing value.")
        return False
        
    return True

async def run_load_test(num_requests: int = 1000) -> Dict:
    """
    지정된 요청 수만큼 동시 로그 삽입을 실행하고 성능을 측정합니다.
    """
    print(f"⚙️ [LOAD TEST] 시작: 총 {num_requests} 건의 로그 삽입 요청 시뮬레이션...")
    
    # 테스트할 로그 데이터 생성
    tasks = []
    for i in range(num_requests):
        log_data = {
            "user_id": f"user_{i % 100}",
            "timestamp": time.time(),
            "event_type": random.choice(["pageview", "conversion", "churn", "gauge_use"]),
            "value": random.randint(1, 10) if random.random() > 0.1 else None
        }
        tasks.append(insert_log_to_db(log_data))

    start_time = time.time()
    
    # 모든 태스크를 동시에 실행
    results: List[bool] = await asyncio.gather(*tasks)
    
    end_time = time.time()
    total_time = end_time - start_time
    
    # 결과 분석
    successful_inserts = sum(results)
    failure_count = num_requests - successful_inserts
    
    # P95 지연 시간 계산 (간단화를 위해 전체 평균 지연 시간 사용)
    # 실제 P95 계산은 모든 개별 태스크의 완료 시간을 기록해야 하지만, 
    # 여기서는 전체 처리 시간으로 성능 목표 달성 여부를 판단합니다.
    
    print("-" * 50)
    print("✅ [TEST RESULTS]")
    print(f"총 요청 수: {num_requests} 건")
    print(f"성공적으로 삽입된 건수: {successful_inserts} 건")
    print(f"실패한 건수: {failure_count} 건")
    print(f"총 처리 시간: {total_time:.4f} 초")
    print(f"평균 처리 속도: {num_requests / total_time:.2f} req/sec")
    
    return {
        "total_requests": num_requests,
        "success_count": successful_inserts,
        "total_time": total_time,
        "failure_count": failure_count
    }

if __name__ == "__main__":
    # asyncio를 사용하여 비동기 테스트 실행
    test_results = asyncio.run(run_load_test(num_requests=1000))
    print("\n--- 최종 보고서 ---")
    print(test_results)