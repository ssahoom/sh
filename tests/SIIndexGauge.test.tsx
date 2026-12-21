import React from 'react';
import { render, screen } from '@testing-library/react';
import SIIndexGauge from '../components/SIIndexGauge';

// Mock Data Setup
const mockData = (ratio: number) => ({
  budgetEstimate: 1000,
  actualCost: Math.round(ratio * 1000),
  lastUpdated: new Date(),
});

// Mocking the component implementation to simplify testing the logic
// NOTE: In a real setup, we would mock the API call, but here we test the internal logic based on props.

describe('SIIndexGauge Component Logic Verification', () => {
  
  // Test Case 1: Perfect Clarity (Ratio <= 1.01)
  test('✅ 1.01% 이하의 통제 상태(Clarity)일 때 올바르게 시각화되는가', () => {
    const data = mockData(1.00); // 1000 vs 1000
    render(<SIIndexGauge data={data} />);

    // Check for the status text and color (Sage Green)
    expect(screen.getByText(/통제 상태 \(✅\)/i)).toBeInTheDocument();
    // Note: Testing CSS color requires more advanced setup, but we check the text logic.
    expect(screen.getByText(/1\.00x/i)).toBeInTheDocument();
  });

  // Test Case 2: Borderline Clarity (Ratio slightly above 1.01, should lean towards Chaos/Warning)
  test('⚠️ 1.01% 초과 상태일 때 올바르게 Chaos로 인식하는가', () => {
    const data = mockData(1.05); // 1050 vs 1000
    render(<SIIndexGauge data={data} />);

    // Check for the Chaos status text
    expect(screen.getByText(/불안 상태 \(⚠️\)/i)).toBeInTheDocument();
    expect(screen.getByText(/1\.05x/i)).toBeInTheDocument();
  });

  // Test Case 3: Severe Chaos (Ratio > 1.2)
  test('🚨 1.2 초과 상태일 때 확실하게 Chaos로 인식하는가', () => {
    const data = mockData(1.5); // 1500 vs 1000
    render(<SIIndexGauge data={data} />);

    // Check for the Chaos status text
    expect(screen.getByText(/불안 상태 \(⚠️\)/i)).toBeInTheDocument();
    expect(screen.getByText(/1\.50x/i)).toBeInTheDocument();
  });

  // Test Case 4: Zero Budget (Edge Case Handling)
  test('🛑 예산이 0일 때 Chaos로 안전하게 전환되는가', () => {
    const zeroBudget = { budgetEstimate: 0, actualCost: 100, lastUpdated: new Date() };
    render(<SIIndexGauge data={zeroBudget} />);

    // Check for Chaos state due to zero budget
    expect(screen.getByText(/불안 상태 \(⚠️\)/i)).toBeInTheDocument();
  });
});