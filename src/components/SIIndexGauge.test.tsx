/**
 * @file SIIndexGauge.test.tsx
 * @description SIIndexGauge 컴포넌트 및 연관 로직에 대한 단위 테스트
 * 핵심 목표: O(1) 로직의 정확성과 Chaos -> Clarity 전환 기능 검증.
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SIIndexGauge from './SIIndexGauge';
import { BudgetInput } from '../services/BudgetControlService';

// 테스트 환경을 위한 Mocking (실제 환경에서는 calculateRiskScore가 독립적으로 테스트됨)
// 여기서는 컴포넌트가 올바르게 상태를 렌더링하는지 확인합니다.

describe('SIIndexGauge Component Validation', () => {
  
  // 🧪 Test Case 1: 초기 상태 (Chaos State Simulation)
  it('should initially display the Chaos state and Terracotta color when estimate > budget', () => {
    // 예산 초과, 불확실성 높음 = Chaos
    const chaosInput: BudgetInput = { 
      targetBudget: 10000000, 
      currentEstimate: 15000000, // 50% 초과
      uncertaintyIndex: 0.5 
    };
    
    render(<SIIndexGauge initialInput={chaosInput} />);
    
    // 'Chaos' 상태 확인
    expect(screen.getByText(/⚠️ 불안정/i)).toBeInTheDocument();
    // Terracotta 색상 (간접적 확인) - gauge-bar에 Chaos-title 클래스가 붙었는지 확인
    const gaugeBar = screen.getByRole('presentation');
    expect(gaugeBar).toHaveStyle('background-color: rgb(199, 93, 78)'); // Terracotta
  });

  // 🧪 Test Case 2: 통제 상태 (Clarity State Simulation)
  it('should display the Clarity state and Sage Green color when estimate < budget', () => {
    // 예산 내, 불확실성 낮음 = Clarity
    const clarityInput: BudgetInput = { 
      targetBudget: 10000000, 
      currentEstimate: 5000000, // 50% 미만 사용
      uncertaintyIndex: 0.1 
    };
    
    render(<SIIndexGauge initialInput={clarityInput} />);
    
    // 'Clarity' 상태 확인
    expect(screen.getByText(/✅ 통제 가능/i)).toBeInTheDocument();
    // Sage Green 색상 (간접적 확인)
    const gaugeBar = screen.getByRole('presentation');
    expect(gaugeBar).toHaveStyle('background-color: rgb(92, 157, 115)'); // Sage Green
  });
  
  // 🧪 Test Case 3: 상호작용 검증 (Transition Test)
  it('should transition from Chaos to Clarity when user inputs reduce the estimate', () => {
    // 초기 상태: Chaos (150% 예산 초과)
    const initialChaosInput: BudgetInput = { 
      targetBudget: 10000000, 
      currentEstimate: 15000000, 
      uncertaintyIndex: 0.5 
    };
    
    const { rerender } = render(<SIIndexGauge initialInput={initialChaosInput} />);
    
    // 1. 초기 Chaos 상태 확인
    expect(screen.getByText(/⚠️ 불안정/i)).toBeInTheDocument();

    // 2. 사용자 상호작용 (견적을 예산 이하로 변경)
    const estimateInput = screen.getByPlaceholderText(/견적 입력/i);
    fireEvent.change(estimateInput, { target: { value: '8000000' } }); // 예산 내로 진입
    
    // 3. 상태 변화 확인 (Transition Check)
    // rerender를 통해 상태 변화가 UI에 반영되었는지 확인
    rerender(<SIIndexGauge />);
    
    expect(screen.getByText(/✅ 통제 가능/i)).toBeInTheDocument();
    // 색상 변화 확인 (Sage Green으로 전환되었는지)
    const gaugeBar = screen.getByRole('presentation');
    expect(gaugeBar).toHaveStyle('background-color: rgb(92, 157, 115)');
  });
});