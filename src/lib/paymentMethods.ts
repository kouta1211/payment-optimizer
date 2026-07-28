import { supabase } from '@/lib/supabase';
import type { PaymentMethod, PaymentMethodType } from '@/types/paymentMethod';

// 一覧取得
export async function fetchPaymentMethods(): Promise<PaymentMethod[]> {
  const { data, error } = await supabase
    .from('payment_methods')
    .select('*')
    .order('created_at');

  if (error) throw error;
  return data;
}

// 新規登録
export async function createPaymentMethod(input: {
  userId: string;
  name: string;
  methodType: PaymentMethodType;
  rewardRate: number;
  bonusCategory: string | null;
  bonusRewardRate: number | null;
}) {
  const { error } = await supabase.from('payment_methods').insert({
    user_id: input.userId,
    name: input.name,
    method_type: input.methodType,
    reward_rate: input.rewardRate,
    bonus_category: input.bonusCategory,
    bonus_reward_rate: input.bonusRewardRate,
  });

  if (error) throw error;
}

// 有効無効切り替え
export async function setPaymentMethodActive(input: {
  id: string;
  isActive: boolean;
}) {
  const { error } = await supabase
    .from('payment_methods')
    .update({ is_active: input.isActive, updated_at: new Date().toISOString() })
    .eq('id', input.id);

  if (error) throw error;
}

export async function deletePaymentMethod(id: string) {
  const { error } = await supabase
    .from('payment_methods')
    .delete()
    .eq('id', id);
  if (error) throw error;
}
