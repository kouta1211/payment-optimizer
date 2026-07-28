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
