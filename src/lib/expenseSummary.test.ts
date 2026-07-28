import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  filterCurrentMonthExpenses,
  summarizeMonthlyExpenses,
} from './expenseSummary';
import type { Expense } from '@/types/expense';

function makeExpense(overrides: Partial<Expense> = {}): Expense {
  return {
    id: 'expense-1',
    user_id: 'user-1',
    payment_method_id: 'pm-1',
    amount: 1000,
    reward_rate_applied: 0.01,
    effective_amount: 990,
    category: '食費',
    store: 'テスト店',
    paid_at: '2026-07-15',
    memo: '',
    created_at: '2026-07-15T00:00:00Z',
    updated_at: '2026-07-15T00:00:00Z',
    ...overrides,
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-07-20T00:00:00Z'));
});

afterEach(() => {
  vi.useRealTimers();
});

describe('filterCurrentMonthExpenses', () => {
  it('paid_atが今月の支出だけを残す', () => {
    const expenses = [
      makeExpense({ id: 'this-month', paid_at: '2026-07-01' }),
      makeExpense({ id: 'last-month', paid_at: '2026-06-30' }),
      makeExpense({ id: 'next-month', paid_at: '2026-08-01' }),
    ];

    const result = filterCurrentMonthExpenses(expenses);

    expect(result.map((expense) => expense.id)).toEqual(['this-month']);
  });

  it('今月の支出が無ければ空配列を返す', () => {
    const expenses = [makeExpense({ paid_at: '2026-06-30' })];
    expect(filterCurrentMonthExpenses(expenses)).toEqual([]);
  });
});

describe('summarizeMonthlyExpenses', () => {
  it('今月分の支出だけを対象に、合計・実質支払額・節約額を計算する', () => {
    const expenses: Expense[] = [
      makeExpense({
        id: 'e1',
        paid_at: '2026-07-01',
        amount: 10000,
        effective_amount: 9700,
      }),
      makeExpense({
        id: 'e2',
        paid_at: '2026-07-10',
        amount: 5000,
        effective_amount: 4900,
      }),
      // 先月分は集計対象外
      makeExpense({
        id: 'e3',
        paid_at: '2026-06-30',
        amount: 99999,
        effective_amount: 1,
      }),
    ];

    const result = summarizeMonthlyExpenses(expenses);

    expect(result).toEqual({
      totalAmount: 15000,
      totalEffectiveAmount: 14600,
      savings: 400,
    });
  });

  it('支出が1件もない場合、すべて0になる', () => {
    const result = summarizeMonthlyExpenses([]);
    expect(result).toEqual({
      totalAmount: 0,
      totalEffectiveAmount: 0,
      savings: 0,
    });
  });
});
