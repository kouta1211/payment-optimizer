import type { Expense } from '@/types/expense';
import type { PaymentMethod } from '@/types/paymentMethod';

export function getEffectiveRewardRate(
  paymentMethod: PaymentMethod,
  category: string
): number {
  if (
    paymentMethod.bonus_category !== null &&
    paymentMethod.bonus_category === category
  ) {
    return paymentMethod.bonus_reward_rate ?? paymentMethod.reward_rate;
  } else {
    return paymentMethod.reward_rate;
  }
}

export function getOptimalPaymentMethod(
  paymentMethods: PaymentMethod[],
  category: string
): PaymentMethod | null {
  const is_active_paymentMethods = paymentMethods.filter((pm) => pm.is_active);
  if (is_active_paymentMethods.length === 0) {
    return null;
  }
  return is_active_paymentMethods.reduce((best, current) => {
    const best_rate = getEffectiveRewardRate(best, category);
    const current_rate = getEffectiveRewardRate(current, category);
    return best_rate <= current_rate ? current : best;
  });
}

export function getOptimalRewardRate(
  paymentMethods: PaymentMethod[],
  category: string
): number {
  const OptimalPaymentMethod = getOptimalPaymentMethod(
    paymentMethods,
    category
  );
  return OptimalPaymentMethod
    ? getEffectiveRewardRate(OptimalPaymentMethod, category)
    : 0;
}

export function isOptimalExpense(
  expense: Expense,
  optimalRewardRate: number
): boolean {
  return expense.reward_rate_applied >= optimalRewardRate;
}

export function summarizeMissedOptimization(
  expenses: Expense[],
  paymentMethods: PaymentMethod[]
): { missedCount: number; missedAmount: number } {
  let missedCount = 0;
  let missedAmount = 0;

  for (const expense of expenses) {
    const optimalRewardRate = getOptimalRewardRate(
      paymentMethods,
      expense.category
    );
    if (!isOptimalExpense(expense, optimalRewardRate)) {
      missedCount += 1;
      missedAmount +=
        expense.amount * (optimalRewardRate - expense.reward_rate_applied);
    }
  }

  return { missedCount, missedAmount };
}
