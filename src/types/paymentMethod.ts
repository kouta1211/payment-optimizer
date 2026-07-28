export type PaymentMethodType =
  'credit_card' | 'debit_card' | 'e_money' | 'qr_payment' | 'cash';

export const PAYMENT_METHOD_TYPE_OPTIONS: {
  value: PaymentMethodType;
  label: string;
}[] = [
  { value: 'credit_card', label: 'クレジットカード' },
  { value: 'debit_card', label: 'デビットカード' },
  { value: 'e_money', label: '電子マネー' },
  { value: 'qr_payment', label: 'QRコード決済' },
  { value: 'cash', label: '現金' },
];

export interface PaymentMethod {
  id: string;
  user_id: string;
  name: string;
  method_type: PaymentMethodType;
  reward_rate: number;
  bonus_category: string | null;
  bonus_reward_rate: number | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
