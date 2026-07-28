import type { PaymentMethod } from '@/types/paymentMethod';
import { Text } from '@chakra-ui/react';

function RecommendedPaymentMethod({
  paymentMethod,
  rewardRate,
}: {
  paymentMethod: PaymentMethod | null;
  rewardRate: number;
}) {
  if (paymentMethod === null) {
    return null;
  } else {
    return (
      <Text color="fg.muted">
        おすすめの決済方法: {paymentMethod.name}(還元率{' '}
        {(rewardRate * 100).toFixed(2)}%)
      </Text>
    );
  }
}

export default RecommendedPaymentMethod;
