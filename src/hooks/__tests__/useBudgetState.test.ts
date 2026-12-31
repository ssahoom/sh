import { useBudgetState, GaugeState, ColorTokens } from '../useBudgetState';
import { renderHook } from '@testing-library/react-hooks';

// Mock React Hooks for testing environment (assuming Jest/Vitest setup)
// In a real environment, we would use the actual testing library setup.
// For this prototype, we simulate the testing logic.

describe('useBudgetState Logic Verification', () => {
  
  // 🎯 극한값 시나리오 1: Clarity State (>= 99.00%)
  test('should return Clarity state and Warm Beige color when SI Index is 99.00% or higher', () => {
    // 99.00%
    const { result: result99 } = renderHook(() => useBudgetState(99.00));
    expect(result99.current.state).toBe('Clarity');
    expect(result99.current.color).toBe(ColorTokens.WarmBeige);

    // 100.00% (완전 통제)
    const { result: result100 } = renderHook(() => useBudgetState(100.00));
    expect(result100.current.state).toBe('Clarity');
    expect(result100.current.color).toBe(ColorTokens.WarmBeige);
  });

  // 🎯 극한값 시나리오 2: Warning State (80.00% <= SI Index < 99.00%)
  test('should return Warning state when SI Index is between 80.00% and 99.00%', () => {
    // 98.99% (Clarity에서 Warning으로 전환되는 경계)
    const { result: resultWarningHigh } = renderHook(() => useBudgetState(98.99));
    expect(resultWarningHigh.current.state).toBe('Warning');
    expect(resultWarningHigh.current.color).toBe('#FF9800'); // Warning color check

    // 80.00% (Warning의 하한선)
    const { result: resultWarningLow } = renderHook(() => useBudgetState(80.00));
    expect(resultWarningLow.current.state).toBe('Warning');
    expect(resultWarningLow.current.color).toBe('#FF9800');
  });

  // 🎯 극한값 시나리오 3: Chaos State (< 80.00%)
  test('should return Chaos state and Chaos Red color when SI Index is below 80.00%', () => {
    // 79.99% (Warning에서 Chaos로 전환되는 경계)
    const { result: resultChaosHigh } = renderHook(() => useBudgetState(79.99));
    expect(resultChaosHigh.current.state).toBe('Chaos');
    expect(resultChaosHigh.current.color).toBe(ColorTokens.ChaosRed);

    // 0.01% (CEO가 강조한 극한값 시나리오)
    const { result: resultChaosExtreme } = renderHook(() => useBudgetState(0.01));
    expect(resultChaosExtreme.current.state).toBe('Chaos');
    expect(resultChaosExtreme.current.color).toBe(ColorTokens.ChaosRed);

    // 0.00% (최소값)
    const { result: resultChaosZero } = renderHook(() => useBudgetState(0.00));
    expect(resultChaosZero.current.state).toBe('Chaos');
    expect(resultChaosZero.current.color).toBe(ColorTokens.ChaosRed);
  });
});