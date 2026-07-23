import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import {
  createPaymentMethod,
  fetchPaymentMethods,
  setPaymentMethodActive,
} from '@/lib/paymentMethods';
import type { PaymentMethodType } from '@/types/paymentMethod';

const PAYMENT_METHODS_QUERY_KEY = ['payment-methods'];

export function usePaymentMethods() {
  return useQuery({
    queryKey: PAYMENT_METHODS_QUERY_KEY,
    queryFn: fetchPaymentMethods,
  });
}

export function useCreatePaymentMethod() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: {
      name: string;
      methodType: PaymentMethodType;
      rewardRate: number;
    }) => createPaymentMethod({ userId: user!.id, ...input }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PAYMENT_METHODS_QUERY_KEY });
    },
  });
}

export function useSetPaymentMethodActive() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setPaymentMethodActive,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PAYMENT_METHODS_QUERY_KEY });
    },
  });
}
