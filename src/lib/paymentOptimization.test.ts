import { describe, expect, it } from 'vitest';
import {
  getEffectiveRewardRate,
  getOptimalPaymentMethod,
  getOptimalRewardRate,
  isOptimalExpense,
  summarizeMissedOptimization,
} from './paymentOptimization';
import type { Expense } from '@/types/expense';
import type { PaymentMethod } from '@/types/paymentMethod';

function makePaymentMethod(
  overrides: Partial<PaymentMethod> = {}
): PaymentMethod {
  return {
    id: 'pm-1',
    user_id: 'user-1',
    name: 'テストカード',
    method_type: 'credit_card',
    reward_rate: 0.01,
    bonus_category: null,
    bonus_reward_rate: null,
    is_active: true,
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-01T00:00:00Z',
    ...overrides,
  };
}

function makeExpense(overrides: Partial<Expense> = {}): Expense {
  return {
    id: 'expense-1',
    user_id: 'user-1',
    payment_method_id: 'pm-1',
    amount: 10000,
    reward_rate_applied: 0.01,
    effective_amount: 9900,
    category: '食費',
    store: 'テスト店',
    paid_at: '2026-07-15',
    memo: '',
    created_at: '2026-07-15T00:00:00Z',
    updated_at: '2026-07-15T00:00:00Z',
    ...overrides,
  };
}

describe('getEffectiveRewardRate', () => {
  it('カテゴリが得意カテゴリと一致する場合、優遇還元率を返す', () => {
    const paymentMethod = makePaymentMethod({
      reward_rate: 0.01,
      bonus_category: 'ネットショッピング',
      bonus_reward_rate: 0.03,
    });
    expect(getEffectiveRewardRate(paymentMethod, 'ネットショッピング')).toBe(
      0.03
    );
  });

  it('カテゴリが得意カテゴリと一致しない場合、基本還元率を返す', () => {
    const paymentMethod = makePaymentMethod({
      reward_rate: 0.01,
      bonus_category: 'ネットショッピング',
      bonus_reward_rate: 0.03,
    });
    expect(getEffectiveRewardRate(paymentMethod, '食費')).toBe(0.01);
  });

  it('得意カテゴリが設定されていない場合、基本還元率を返す', () => {
    const paymentMethod = makePaymentMethod({
      reward_rate: 0.02,
      bonus_category: null,
      bonus_reward_rate: null,
    });
    expect(getEffectiveRewardRate(paymentMethod, '食費')).toBe(0.02);
  });

  it('得意カテゴリは一致するがbonus_reward_rateがnullの場合、基本還元率にフォールバックする', () => {
    const paymentMethod = makePaymentMethod({
      reward_rate: 0.02,
      bonus_category: '食費',
      bonus_reward_rate: null,
    });
    expect(getEffectiveRewardRate(paymentMethod, '食費')).toBe(0.02);
  });
});

describe('getOptimalPaymentMethod', () => {
  it('アクティブなカードの中で、そのカテゴリの実質還元率が最大のカードを返す', () => {
    const cardA = makePaymentMethod({
      id: 'card-a',
      reward_rate: 0.01,
      bonus_category: 'ネットショッピング',
      bonus_reward_rate: 0.03,
    });
    const cardB = makePaymentMethod({ id: 'card-b', reward_rate: 0.02 });

    expect(
      getOptimalPaymentMethod([cardA, cardB], 'ネットショッピング')?.id
    ).toBe('card-a');
    expect(getOptimalPaymentMethod([cardA, cardB], '食費')?.id).toBe('card-b');
  });

  it('is_active=falseのカードは対象から除外する', () => {
    const activeCard = makePaymentMethod({
      id: 'active',
      reward_rate: 0.01,
      is_active: true,
    });
    const inactiveCard = makePaymentMethod({
      id: 'inactive',
      reward_rate: 0.05,
      is_active: false,
    });

    expect(
      getOptimalPaymentMethod([activeCard, inactiveCard], '食費')?.id
    ).toBe('active');
  });

  it('アクティブなカードが1件もない場合、nullを返す', () => {
    const inactiveCard = makePaymentMethod({ is_active: false });
    expect(getOptimalPaymentMethod([inactiveCard], '食費')).toBeNull();
    expect(getOptimalPaymentMethod([], '食費')).toBeNull();
  });
});

describe('getOptimalRewardRate', () => {
  it('最適なカードの実質還元率を返す(得意カテゴリの優遇を反映する)', () => {
    const cardA = makePaymentMethod({
      reward_rate: 0.01,
      bonus_category: 'ネットショッピング',
      bonus_reward_rate: 0.03,
    });
    expect(getOptimalRewardRate([cardA], 'ネットショッピング')).toBe(0.03);
    expect(getOptimalRewardRate([cardA], '食費')).toBe(0.01);
  });

  it('対象カードが1件もない場合、0を返す', () => {
    expect(getOptimalRewardRate([], '食費')).toBe(0);
  });
});

describe('isOptimalExpense', () => {
  it('記録時の還元率が最適還元率以上なら最適と判定する', () => {
    const expense = makeExpense({ reward_rate_applied: 0.03 });
    expect(isOptimalExpense(expense, 0.03)).toBe(true);
    expect(isOptimalExpense(expense, 0.02)).toBe(true);
  });

  it('記録時の還元率が最適還元率を下回るなら最適でないと判定する', () => {
    const expense = makeExpense({ reward_rate_applied: 0.01 });
    expect(isOptimalExpense(expense, 0.02)).toBe(false);
  });
});

describe('summarizeMissedOptimization', () => {
  it('最適でない支出の件数と機会損失額を集計する', () => {
    const cardA = makePaymentMethod({
      id: 'card-a',
      reward_rate: 0.01,
      bonus_category: 'ネットショッピング',
      bonus_reward_rate: 0.03,
    });
    const cardB = makePaymentMethod({ id: 'card-b', reward_rate: 0.02 });
    const paymentMethods = [cardA, cardB];

    const expenses: Expense[] = [
      // ネットショッピングでカードA使用(最適: 3%)→最適
      makeExpense({
        id: 'e1',
        category: 'ネットショッピング',
        amount: 10000,
        reward_rate_applied: 0.03,
      }),
      // ネットショッピングでカードB使用(最適は3%だが2%しか適用されていない)→最適でない
      makeExpense({
        id: 'e2',
        category: 'ネットショッピング',
        amount: 10000,
        reward_rate_applied: 0.02,
      }),
      // 食費でカードB使用(最適: 2%)→最適
      makeExpense({
        id: 'e3',
        category: '食費',
        amount: 5000,
        reward_rate_applied: 0.02,
      }),
      // 食費でカードA使用(最適は2%だが1%しか適用されていない)→最適でない
      makeExpense({
        id: 'e4',
        category: '食費',
        amount: 5000,
        reward_rate_applied: 0.01,
      }),
    ];

    const result = summarizeMissedOptimization(expenses, paymentMethods);

    expect(result.missedCount).toBe(2);
    // 10000 * (0.03 - 0.02) + 5000 * (0.02 - 0.01) = 100 + 50
    expect(result.missedAmount).toBeCloseTo(150);
  });

  it('すべて最適な支出の場合、missedCountとmissedAmountは0になる', () => {
    const cardA = makePaymentMethod({ reward_rate: 0.02 });
    const expenses: Expense[] = [
      makeExpense({ category: '食費', reward_rate_applied: 0.02 }),
    ];

    const result = summarizeMissedOptimization(expenses, [cardA]);
    expect(result).toEqual({ missedCount: 0, missedAmount: 0 });
  });

  it('支出が0件の場合、missedCountとmissedAmountは0になる', () => {
    const result = summarizeMissedOptimization([], []);
    expect(result).toEqual({ missedCount: 0, missedAmount: 0 });
  });
});
