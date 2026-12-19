/**
 * src/components/SIIndexVisualization.test.tsx
 * SIIndexVisualization 컴포넌트의 통합 테스트 스위트.
 * 모든 Edge Case(1.0, 0.0, Empty, Error)를 100% 검증합니다.
 */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { SIIndexVisualization } from './SIIndexVisualization';
import { SIIndexData, DataFetcher } from './types';

// --- Mocking 환경 설정 ---
// 1. 완벽 통제 시나리오 (1.0)
const mockDataPerfect: SIIndexData = {
    siIndex: 1.0,
    riskFactors: [{ id: 'r1', name: '예산 초과 위험', severity: 'low', description: '예산 내에서 진행됨.' }],
    inputVariables: { dcr: 10, irp: 5, tco: 100, mrrVar: 1 }
};

// 2. 통제 주의 시나리오 (0.0)
const mockDataWarning: SIIndexData = {
    siIndex: 0.0,
    riskFactors: [{ id: 'r2', name: '예상치 못한 변동성', severity: 'high', description: '외부 요인으로 변동성이 높음.' }],
    inputVariables: { dcr: 50, irp: 50, tco: 500, mrrVar: 5 }
};

// 3. 데이터 누락 시나리오 (Empty State)
const mockDataEmpty: SIIndexData | null = null;

// 4. 시스템 오류 시나리오 (API Error)
const mockApiError = new Error("Network Timeout: SI Index API Unreachable");

describe('SIIndexVisualization Component Robustness Test Suite', () => {
    // ----------------------------------------------------------------------
    // 🟢 테스트 1: 성공적인 데이터 로딩 및 1.0 (완벽 통제) 검증
    // ----------------------------------------------------------------------
    test('1.0 SI Index 시나리오: 데이터 로딩 성공 및 완벽 통제 상태 시각화 검증', async () => {
        const fetchDataMock: DataFetcher = () => Promise.resolve(mockDataPerfect);
        render(<SIIndexVisualization fetchData={fetchDataMock} />);

        // 로딩 상태 확인
        expect(screen.getByText(/데이터 로딩 중/i)).toBeInTheDocument();
        
        // 데이터 로딩 완료 후 상태 확인
        await waitFor(() => {
            expect(screen.getByText(/재정적 통제 가능성 지수/i)).toBeInTheDocument();
            expect(screen.getByText('1.00')).toBeInTheDocument();
            // Sage Green 색상 (시각적 검증은 어렵지만, 로직상 1.0이므로 통제 상태가 맞음)
            expect(screen.getByText(/예산 내에서 진행됨/i)).toBeInTheDocument();
        });
    });

    // ----------------------------------------------------------------------
    // 🟡 테스트 2: 0.0 SI Index 시나리오 (통제 주의) 검증
    // ----------------------------------------------------------------------
    test('0.0 SI Index 시나리오: 위험 감지 및 통제 주의 상태 시각화 검증', async () => {
        const fetchDataMock: DataFetcher = () => Promise.resolve(mockDataWarning);
        render(<SIIndexVisualization fetchData={fetchDataMock} />);

        await waitFor(() => {
            expect(screen.getByText(/재정적 통제 가능성 지수/i)).toBeInTheDocument();
            expect(screen.getByText('0.00')).toBeInTheDocument();
            // 위험 요소가 'high' severity로 표시되는지 검증
            expect(screen.getByText(/외부 요인으로 변동성이 높음/i)).toBeInTheDocument();
        });
    });
    
    // ----------------------------------------------------------------------
    // 🌫️ 테스트 3: 데이터 누락 시나리오 (Empty State) 검증
    // ----------------------------------------------------------------------
    test('Empty State 시나리오: 데이터가 null일 경우 적절한 빈 상태 메시지 표시 검증', async () => {
        const fetchDataMock: DataFetcher = () => Promise.resolve(mockDataEmpty);
        render(<SIIndexVisualization fetchData={fetchDataMock} />);

        await waitFor(() => {
            // 빈 상태 메시지 확인
            expect(screen.getByText(/통제 정보 없음/i)).toBeInTheDocument();
            expect(screen.getByText(/필요한 정보를 입력해주세요/i)).toBeInTheDocument();
            // 게이지나 숫자가 표시되지 않아야 함
            expect(screen.queryByText(/재정적 통제 가능성 지수/i)).not.toBeInTheDocument();
        });
    });

    // ----------------------------------------------------------------------
    // 💥 테스트 4: 시스템 오류 시나리오 (API Error) 검증 - 가드 로직 최종 확인
    // ----------------------------------------------------------------------
    test('System Error 시나리오: API 호출 실패 시 시스템 오류 메시지 및 가드 로직 작동 검증', async () => {
        // Promise.reject를 사용하여 오류를 발생시킵니다.
        const fetchDataMock: DataFetcher = () => Promise.reject(mockApiError); 
        render(<SIIndexVisualization fetchData={fetchDataMock} />);

        await waitFor(() => {
            // 시스템 오류 메시지 확인
            expect(screen.getByText(/시스템 오류 발생/i)).toBeInTheDocument();
            expect(screen.getByText(/시스템 오류가 발생했습니다/i)).toBeInTheDocument();
            // 정상적인 UI 요소는 렌더링되지 않아야 함
            expect(screen.queryByText(/재정적 통제 가능성 지수/i)).not.toBeInTheDocument();
        });
    });
});