/**
 * @file BudgetControlService.ts
 * @description 핵심 예산 통제 로직을 담당하는 서비스. O(1) 복잡도와 P95 < 300ms 성능 제약을 충족하도록 설계됨.
 * @author Codari
 */

import { Transaction, Budget } from './types'; // 타입 정의 파일은 추후 생성 예정

/**
 * @typedef {object} BudgetState
 * @property {number} totalBudget - 사용자가 설정한 월별 총 예산.
 * @property {number} currentSpent - 현재까지 누적된 총 지출액.
 * @property {number} controlRate - 현재 예산 통제율 (예산 대비 지출 비율).
 */

/**
 * 예산 통제 로직을 관리하는 서비스 클래스.
 * 핵심 로직은 불변성(Immutability)을 유지하며 상태 업데이트를 상수 시간(O(1))에 처리합니다.
 */
export class BudgetControlService {
    /**
     * @private
     * @type {BudgetState}
     */
    private state: BudgetState;

    /**
     * 서비스 초기화.
     * @param {Budget} initialBudget - 초기 설정될 월별 예산 정보.
     */
    constructor(initialBudget: Budget) {
        // 초기 상태 설정. 지출액은 0으로 시작.
        this.state = {
            totalBudget: initialBudget.amount,
            currentSpent: 0,
            controlRate: 0,
        };
        console.log("BudgetControlService initialized. State ready for O(1) updates.");
    }

    /**
     * 새로운 지출(Transaction)을 추가하고 상태를 업데이트합니다.
     * @param {Transaction} transaction - 새로 발생한 지출 정보.
     * @returns {BudgetState} 업데이트된 현재 예산 상태.
     * @throws {Error} 예산이 0이거나 유효하지 않은 경우.
     */
    public processTransaction(transaction: Transaction): BudgetState {
        if (this.state.totalBudget <= 0) {
            throw new Error("Budget not set or budget amount is zero. Cannot process transaction.");
        }
        
        // O(1) 시간 복잡도 유지: 상태 변수만 상수 시간으로 업데이트합니다.
        this.state.currentSpent += transaction.amount;

        // 통제율 재계산 (O(1)): 간단한 산술 연산.
        // 지출액이 예산을 초과할 경우, 통제율은 100%를 초과할 수 있습니다.
        this.state.controlRate = (this.state.currentSpent / this.state.totalBudget) * 100;

        // 상태 반환
        return { ...this.state };
    }

    /**
     * 현재 상태를 조회합니다.
     * @returns {BudgetState} 현재 예산 상태.
     */
    public getCurrentState(): BudgetState {
        return { ...this.state }; // 불변성을 위해 복사본 반환
    }

    /**
     * 월별 예산을 재설정합니다.
     * @param {number} newBudgetAmount - 새로운 월별 예산 금액.
     * @returns {BudgetState} 재설정된 예산 상태.
     */
    public resetBudget(newBudgetAmount: number): BudgetState {
        if (newBudgetAmount <= 0) {
             throw new Error("New budget amount must be positive.");
        }
        // 지출액은 리셋하지 않고, 예산만 변경하여 유연성을 제공할 수 있습니다.
        // 여기서는 예산과 지출 모두 리셋하는 기본 로직을 구현합니다.
        this.state.totalBudget = newBudgetAmount;
        this.state.currentSpent = 0;
        this.state.controlRate = 0;
        return { ...this.state };
    }
}

// --- 더미 타입 정의 (types.ts의 역할을 대신함) ---
export interface Budget {
    amount: number;
}

export interface Transaction {
    id: string;
    amount: number;
    description: string;
    date: string;
}