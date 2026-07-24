// TODO: expenses用のReact Queryフック(src/hooks/usePaymentMethods.ts と対応)。
// useExpenses() / useCreateExpense() を用意する。
// useCreateExpense内で、選択されたpayment_method_idからusePaymentMethods()の
// 結果を参照し、その時点のreward_rateをreward_rate_appliedとして送信する。

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { createExpense, fetchExpenses } from '@/lib/expenses';

const EXPENSES_QUERY_KEY = ['expenses'];

export function useExpenses() {
  return useQuery({
    queryKey: EXPENSES_QUERY_KEY,
    queryFn: fetchExpenses,
  });
}

export function useCreateExpense() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: {
      payment_method_id: string;
      amount: number;
      reward_rate_applied: number;
      category: string;
      store: string;
      paid_at: string;
      memo: string;
    }) => createExpense({ userId: user!.id, ...input }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EXPENSES_QUERY_KEY });
    },
  });
}
