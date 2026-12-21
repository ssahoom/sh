import { useState, useEffect } from 'react';
import { BudgetStatus, validateBudgetStatus } from '../types/BudgetTypes';

/**
 * @fileoverview useBudgetStatus.ts - 예산 상태 데이터 관리를 위한 Mock API Hook.
 *
 * 실제 백엔드와 통신하기 전까지, '1.01% 통제'를 시뮬레이션하는 Mock 데이터를 반환합니다.
 * P95 < 300ms 응답 속도를 시뮬레이션하기 위해 짧은 지연 시간을 사용합니다.
 *
 * @returns {BudgetStatus | null} 현재 예산 상태 데이터.
 */
export const useBudgetStatus = () => {
  const [budgetStatus, setBudgetStatus] = useState<BudgetStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 시뮬레이션된 네트워크 지연 시간 (300ms 미만 보장)
    const fetchBudgetStatus = () => {
      const delay = 200; 
      setIsLoading(true);

      setTimeout(() => {
        // 시뮬레이션 로직: 1.01% 통제(Clarity)와 Chaos(불안정) 상태를 랜덤하게 전환
        const isChaos = Math.random() > 0.8; 
        
        let ratio: number;
        let message: string;
        let trend: 'up' | 'down' | 'stable';

        if (isChaos) {
          // Chaos 상태: 1.2 초과
          ratio = 1.2 + Math.random() * 0.5; 
          message = "🚨 예산 통제 불가능 영역 진입! 추가 검토가 필요합니다.";
          trend = Math.random() > 0.5 ? 'up' : 'down';
        } else {
          // Clarity 상태: 1.01 이하
          ratio = 1.00 + Math.random() * 0.01; 
          message = "✅ 1.01% 통제 범위 내 안정적입니다. 걱정 없이 진행하세요.";
          trend = Math.random() > 0.5 ? 'down' : 'stable';
        }

        const mockData: BudgetStatus = {
          currentRatio: parseFloat(ratio.toFixed(3)),
          statusMessage: message,
          trend: trend,
          totalBudget: 5000000, // 500만원
          spentAmount: Math.floor(Math.random() * 4000000) + 100000,
        };

        if (validateBudgetStatus(mockData)) {
          setBudgetStatus(mockData);
        } else {
          console.error("Mock API returned invalid data.");
        }
        setIsLoading(false);
      }, delay);
    };

    fetchBudgetStatus();
  }, []);

  return { budgetStatus, isLoading };
};