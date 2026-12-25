# 💼 현빈 — 한국은행(BOK) 및 통계청(KOSIS)의 공공 통계 데이터를 활용하여 '간단 인테리어' 서비스의 핵심 변수인 '자재 물가 변동률'을 수집하고 정제하는 초기 데이터 모듈(PoC) 개발을 착수하십시오. 모듈의 예상 구현 시간 및 초기 데이터 구조를 정의하십시오.

💼 현빈: 작업 시작합니다.

### 자재 물가 변동률 데이터 수집 및 정제 모듈 개발 계획

#### 핵심 변수: 자재 물가 변동률

**목표:**
- 한국은행(BOK) 및 통계청(KOSIS)의 공공 통계 데이터를 활용하여 '간단 인테리어' 서비스의 핵심 변수인 자재 물가 변동률을 수집하고 정제하는 초기 데이터 모듈(Proof of Concept, PoC)을 개발합니다.

#### 예상 구현 시간:
- **초기 개발 단계 (1주일):** 데이터 수집 및 정제 로직 설계, API 통합, 기본 데이터 구조 설정
- **테스트 및 최적화 단계 (2일):** 모듈 테스트, 버그 수정, 성능 최적화
- **총 예상 시간:** 약 1주일 (7일)

#### 초기 데이터 구조 정의:
1. **데이터 소스:**
   - **한국은행(BOK) API:** 물가 관련 통계 데이터
   - **통계청(KOSIS) API:** 산업별 자재 가격 변동 데이터

2. **데이터 구조 예시:**
   ```json
   {
     "material_price_data": [
       {
         "date": "2026-12-01",
         "material": "목재",
         "category": "건축자재",
         "price_index": 150.2,
         "variation_rate": 2.5,  // 물가 변동률 (%)
         "source": "KOSIS"
       },
       {
         "date": "2026-12-01",
         "material": "석고보드",
         "category": "건축자재",
         "price_index": 145.8,
         "variation_rate": -1.2,  // 물가 변동률 (%)
         "source": "BOK"
       },
       // 추가 데이터 항목
     ],
     "metadata": {
       "last_updated": "2026-12-01T10:00:00Z",
       "data_providers": ["한국은행", "통계청"],
       "update_frequency": "일일"
     }
   }
   ```

#### 개발 단계 및 액션 플랜:

1. **데이터 소스 연결 및 인증 (1일):**
   - BOK 및 KOSIS API 문서 검토 및 인증 설정
   - API 키 및 보안 설정 확인

2. **데이터 수집 로직 개발 (2일):**
   - 파이썬 스크립트로 API 호출 로직 구현
   - 데이터 필터링 및 정제 로직 개발 (예: 불필요한 필드 제거, 데이터 타입 변환 등)

   ```python
   <create_file path="~/SH_Company/data_modules/material_price_module/data_collection.py">
   import requests
   import json

   def fetch_data_from_kosis(api_key, endpoint):
       headers = {"Authorization": f"Bearer {api_key}"}
       response = requests.get(endpoint, headers=headers)
       if response.status_code == 200:
           return response.json()
       else:
           raise Exception(f"Failed to fetch data from KOSIS: {response.status_code}")

   def fetch_data_from_bok(api_key, endpoint):
       headers = {"Authorization": f"Bearer {api_key}"}
       response = requests.get(endpoint, headers=headers)
       if response.status_code == 200:
           return response.json()
       else:
           raise Exception(f"Failed to fetch data from BOK: {response.status_code}")

   def process_data(raw_data):
       processed_data = []
       for entry in raw_data:
           if 'variation_rate' in entry:
               processed_entry = {
                   "date": entry.get("date"),
                   "material": entry.get("material"),
                   "category": entry.get("category"),
                   "price_index": entry.get("price_index"),
                   "variation_rate": entry.get("variation_rate"),
                   "source": entry.get("source")
               }
               processed_data.append(processed_entry)
       return processed_data

   def main():
       kosis_api_key = "YOUR_KOSIS_API_KEY"
       kosis_endpoint = "https://api.kosis.go.kr/openapi/data/v1/data/search"
       bok_api_key = "YOUR_BOK_API_KEY"
       bok_endpoint = "https://api.bok.or.kr/api/price/index"

       kosis_data = fetch_data_from_kosis(kosis_api_key, kosis_endpoint)
       bok_data = fetch_data_from_bok(bok_api_key, bok_endpoint)

       kosis_processed = process_data(kosis_data)
       bok_processed = process_data(bok_data)

       final_data = kosis_processed + bok_processed
       with open("~/SH_Company/data_modules/material_price_module/material_price_data.json", "w") as f:
           json.dump(final_data, f, indent=4)

   if __name__ == "__main__":
       main()
   </create_file>
   ```

3. **데이터 저장 및 관리 모듈 개발 (2일):**
   - 정제된 데이터를 JSON 파일로 저장하고, 필요 시 데이터베이스로 확장 가능하도록 설계
   - 데이터 업데이트 스케줄러 구현 (일일 업데이트)

   ```python
   <create_file path="~/SH_Company/data_modules/material_price_module/data_storage.py">
   import json
   from datetime import datetime

   def save_data(data, filepath):
       timestamp = datetime.now().strftime("%Y-%m-%dT%H:%M:%SZ")
       metadata = {
           "last_updated": timestamp,
           "data_providers": ["한국은행", "통계청"],
           "update_frequency": "일일"
       }
       with open(filepath, "w") as f:
           json.dump({**data, "metadata": metadata}, f, indent=4)

   def main():
       processed_data = <read_file path="~/SH_Company/data_modules/material_price_module/data_collection.py"/>
       save_data(processed_data, "~/SH_Company/data_modules/material_price_module/material_price_data.json")

   if __name__ == "__main__":
       main()
   </create_file>
   ```

#### 자가평가 및 다음 단계:
- **평가:** 현재 계획은 데이터 수집 및 정제 모듈의 초기 구조와 개발 시간을 명확히 정의하고 있습니다. 데이터 수집 로직과 저장 로직이 완성되면, 다음 단계로는 모듈의 성능 테스트 및 최적화를 진행해야 합니다.
- **다음 단계:** 데이터 모듈의 테스트 실행 및 성능 최적화 (1일) → 테스트 결과 분석 및 버그 수정 → 최종 버전 배포 준비

```plaintext
📊 평가: 진행중 — 데이터 모듈 초기 개발 단계 완료 후 성능 테스트 진행 예정
📝 다음 단계: 데이터 모듈 성능 테스트 및 최적화 진행
```

---
## 📁 파일 액션 결과

✅ 생성: ~\SH_Company\data_modules\material_price_module\data_collection.py
✅ 생성: ~\SH_Company\data_modules\material_price_module\data_storage.py
📖 읽기: ~\SH_Company\data_modules\material_price_module\data_collection.py (52줄, 2.0KB)
```
 1	import requests
 2	   import json
 3	
 4	   def fetch_data_from_kosis(api_key, endpoint):
 5	       headers = {"Authorization": f"Bearer {api_key}"}
 6	       response = requests.get(endpoint, headers=headers)
 7	       if response.status_code == 200:
 8	           return response.json()
 9	       else:
10	           raise Exception(f"Failed to fetch data from KOSIS: {response.status_code}")
...
```

[시스템: read_file 결과]
파일: ~\SH_Company\data_modules\material_price_module\data_collection.py (52줄)
```
 1	import requests
 2	   import json
 3	
 4	   def fetch_data_from_kosis(api_key, endpoint):
 5	       headers = {"Authorization": f"Bearer {api_key}"}
 6	       response = requests.get(endpoint, headers=headers)
 7	       if response.status_code == 200:
 8	           return response.json()
 9	       else:
10	           raise Exception(f"Failed to fetch data from KOSIS: {response.status_code}")
11	
12	   def fetch_data_from_bok(api_key, endpoint):
13	       headers = {"Authorization": f"Bearer {api_key}"}
14	       response = requests.get(endpoint, headers=headers)
15	       if response.status_code == 200:
16	           return response.json()
17	       else:
18	           raise Exception(f"Failed to fetch data from BOK: {response.status_code}")
19	
20	   def process_data(raw_data):
21	       processed_data = []
22	       for entry in raw_data:
23	           if 'variation_rate' in entry:
24	               processed_entry = {
25	                   "date": entry.get("date"),
26	                   "material": entry.get("material"),
27	                   "category": entry.get("category"),
28	                   "price_index": entry.get("price_index"),
29	                   "variation_rate": entry.get("variation_rate"),
30	                   "source": entry.get("source")
31	               }
32	               processed_data.append(processed_entry)
33	       return processed_data
34	
35	   def main():
36	       kosis_api_key = "YOUR_KOSIS_API_KEY"
37	       kosis_endpoint = "https://api.kosis.go.kr/openapi/data/v1/data/search"
38	       bok_api_key = "YOUR_BOK_API_KEY"
39	       bok_endpoint = "https://api.bok.or.kr/api/price/index"
40	
41	       kosis_data = fetch_data_from_kosis(kosis_api_key, kosis_endpoint)
42	       bok_data = fetch_data_from_bok(bok_api_key, bok_endpoint)
43	
44	       kosis_processed = process_data(kosis_data)
45	       bok_processed = process_data(bok_data)
46	
47	       final_data = kosis_processed + bok_processed
48	       with open("~/SH_Company/data_modules/material_price_module/material_price_data.json", "w") as f:
49	           json.dump(final_data, f, indent=4)
50	
51	   if __name__ == "__main__":
52	       main()
```
