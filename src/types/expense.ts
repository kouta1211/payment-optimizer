// TODO: 支出記録(expenses)の型定義。
// Expense型(id, user_id, payment_method_id, amount, reward_rate_applied,
// effective_amount, category, store, paid_at, memo, created_at, updated_at)を
// src/types/paymentMethod.ts の PaymentMethod 型と同じ形で定義する。

export interface Expense {
  id: string;
  user_id: string;
  payment_method_id: string;
  amount: number;
  reward_rate_applied: number;
  effective_amount: number;
  category: string;
  store: string;
  paid_at: string;
  memo: string;
  created_at: string;
  updated_at: string;
}
