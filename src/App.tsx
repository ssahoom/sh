import React, { useState } from 'react';
import SIIndexGauge from './components/SIIndexGauge';
import './index.css';

// 테스트 케이스 데이터
interface TestCase {
  id: number;
  description: string;
  value: number;
  expectedState: 'Stable' | 'Unstable' | 'Crisis';
}

const TEST_CASES: TestCase[] = [
  // 1. 완벽한 통제 상태 (Warm Beige)
  { id: 1, description: 'Ideal Control (1.0)', value: 1.0, expectedState: 'Stable' },
  // 2. 안정적 통제 상태 (Warm Beige)
  { id: 2, description: 'Stable Control (1.05)', value: 1.05, expectedState: 'Stable' },
  // 3. 미세한 불안정 상태 (Chaos Red)
  { id: 3, description: 'Slight Instability (0.9)', value: 0.9, expectedState: 'Unstable' },
  // 4. 심각한 불안정 상태 (Chaos Red)
  { id: 4, description: 'High Instability (0.4)', value: 0.4, expectedState: 'Unstable' },
  // 5. 극한 위기 상태 (Crisis Red)
  { id: 5, description: 'Crisis State (0.0005)', value: 0.0005, expectedState: 'Crisis' },
  // 6. 극단적 안정 상태 (과도한 통제)
  { id: 6, description: 'Over Control (2.5)', value: 2.5, expectedState: 'Stable' },
];

const App: React.FC = () => {
  const [testCase, setTestCase] = useState<TestCase>(TEST_CASES[0]);

  const handleNextCase = () => {
    const currentIndex = TEST_CASES.findIndex(tc => tc.id === testCase.id);
    if (currentIndex < TEST_CASES.length - 1) {
      setTestCase(TEST_CASES[currentIndex + 1]);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1>💻 SI Index Gauge 통합 테스트 환경</h1>
      <p>현재 테스트 케이스: {testCase.description} (값: {testCase.value})</p>
      
      <div style={{ margin: '40px 0' }}>
        <SIIndexGauge siIndexValue={testCase.value} />
      </div>

      <div style={{ textAlign: 'center' }}>
        <button 
          onClick={handleNextCase} 
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          다음 테스트 케이스로 이동 ➡️
        </button>
        <p style={{ marginTop: '20px', fontSize: '0.9em', color: '#666' }}>
          ⚠️ 이 테스트는 컴포넌트의 상태 변화 및 애니메이션 안정성을 검증하기 위한 최소 단위 테스트입니다.
        </p>
      </div>
    </div>
  );
};

export default App;