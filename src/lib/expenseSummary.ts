import type { Expense } from '@/types/expense';

export function summarizeMonthlyExpenses(expenses: Expense[]): {
  totalAmount: number;
  totalEffectiveAmount: number;
  savings: number;
} {
  const monthlyExpenses = filterCurrentMonthExpenses(expenses);
  const totalAmount = monthlyExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );
  const totalEffectiveAmount = monthlyExpenses.reduce(
    (sum, expense) => sum + expense.effective_amount,
    0
  );

  return {
    totalAmount,
    totalEffectiveAmount,
    savings: totalAmount - totalEffectiveAmount,
  };
}

export function filterCurrentMonthExpenses(expenses: Expense[]): Expense[] {
  const currentYearMonth = new Date().toISOString().slice(0, 7);
  const monthlyExpenses = expenses.filter((expense) =>
    expense.paid_at.startsWith(currentYearMonth)
  );
  return monthlyExpenses;
}
