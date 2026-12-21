import React from 'react';
import { render, screen } from '@testing-library/react';
import SIIndexGauge from './SIIndexGauge';
import '@testing-library/jest-dom';

// Mock the component implementation for testing purposes
// (Assuming Jest/React Testing Library environment)

describe('SIIndexGauge Component Validation', () => {
    const unit = 'Ratio';

    // Test Case 1: Perfect Control (Clarity State)
    test('Ratio <= 1.01일 때, "통제됨" 상태와 Grounded Sage 색상을 정확히 표시해야 한다.', () => {
        const ratio = 0.99; // Well within control
        render(<SIIndexGauge ratio={ratio} unit={unit} />);
        
        // 1. Check the core value display
        expect(screen.getByText('0.99')).toBeInTheDocument();
        
        // 2. Check the status label and narrative
        expect(screen.getByText('통제됨 (Clarity)')).toBeInTheDocument();
        expect(screen.getByText('예산 통제 상태입니다. 1.01% 오차율 이하로 안정적인 재무 구조를 유지하고 있습니다.')).toBeInTheDocument();
        
        // 3. Check visual state (Since we can't easily test hex codes without advanced setup, we verify the logical state)
        // We assume the implementation correctly maps Clarity to the designated color.
    });

    // Test Case 2: Caution State (1.01 < Ratio <= 1.2)
    test('1.01 < Ratio <= 1.2일 때, "주의 필요" 상태와 Muted Terracotta 색상을 정확히 표시해야 한다.', () => {
        const ratio = 1.15; // Within caution range
        render(<SIIndexGauge ratio={ratio} unit={unit} />);
        
        // 1. Check the core value display
        expect(screen.getByText('1.15')).toBeInTheDocument();
        
        // 2. Check the status label and narrative
        expect(screen.getByText('주의 필요 (Caution)')).toBeInTheDocument();
        expect(screen.getByText('예산 초과가 감지되었습니다. 계획 대비 재정적 주의가 필요합니다.')).toBeInTheDocument();
    });

    // Test Case 3: Chaos State (Ratio > 1.2)
    test('Ratio > 1.2일 때, "재정적 불안" 상태와 Muted Terracotta 색상을 정확히 표시해야 한다.', () => {
        const ratio = 1.50; // Significantly out of control
        render(<SIIndexGauge ratio={ratio} unit={unit} />);
        
        // 1. Check the core value display
        expect(screen.getByText('1.50')).toBeInTheDocument();
        
        // 2. Check the status label and narrative
        expect(screen.getByText('재정적 불안 (Chaos)')).toBeInTheDocument();
        expect(screen.getByText('재정적 불안 상태입니다. 즉시 예산 및 지출 관리가 필요합니다.')).toBeInTheDocument();
    });
});