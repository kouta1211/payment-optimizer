// TODO: Expense[]を受け取り、今月分の集計を返す純粋関数(Supabase通信・Reactに依存しない)。
// - 今月の判定は expense.paid_at (例: "2026-07-24") が現在の年月("2026-07")で
//   始まるかどうかで判定する(startsWith)。dayjsなどのライブラリは使わない。
// - 戻り値のイメージ: { totalAmount, totalEffectiveAmount, savings }
//   savings = totalAmount - totalEffectiveAmount

import type { Expense } from '@/types/expense';

export function summarizeMonthlyExpenses(expenses: Expense[]): {
  totalAmount: number;
  totalEffectiveAmount: number;
  savings: number;
} {
  const currentYearMonth = new Date().toISOString().slice(0, 7);
  const monthlyExpenses = expenses.filter((expense) =>
    expense.paid_at.startsWith(currentYearMonth)
  );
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
