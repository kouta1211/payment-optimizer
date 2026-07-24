// TODO: expensesテーブルへのSupabaseクエリ関数群(src/lib/paymentMethods.ts と対応)。
// - fetchExpenses(): order('paid_at', { ascending: false }) で取得
// - createExpense(): amount と reward_rate_applied のみ送信する(effective_amountは
//   生成列のためINSERTペイロードに含めない)

import { supabase } from '@/lib/supabase';
import type { Expense } from '@/types/expense';

// 一覧取得
export async function fetchExpenses(): Promise<Expense[]> {
  const { data, error } = await supabase
    .from('expenses')
    .select('*')
    .order('paid_at', { ascending: false });

  if (error) throw error;
  return data;
}

// 新規登録
export async function createExpense(input: {
  userId: string;
  payment_method_id: string;
  amount: number;
  reward_rate_applied: number;
  category: string;
  store: string;
  paid_at: string;
  memo: string;
}) {
  const { error } = await supabase.from('expenses').insert({
    user_id: input.userId,
    payment_method_id: input.payment_method_id,
    amount: input.amount,
    reward_rate_applied: input.reward_rate_applied,
    category: input.category,
    store: input.store,
    paid_at: input.paid_at,
    memo: input.memo,
  });

  if (error) throw error;
}
