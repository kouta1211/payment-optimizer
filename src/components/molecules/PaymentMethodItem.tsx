import { Badge, Button, Flex, Text } from '@chakra-ui/react';
import { useSetPaymentMethodActive } from '@/hooks/usePaymentMethods';
import { PAYMENT_METHOD_TYPE_OPTIONS } from '@/types/paymentMethod';
import type { PaymentMethod } from '@/types/paymentMethod';

function PaymentMethodItem({
  paymentMethod,
}: {
  paymentMethod: PaymentMethod;
}) {
  const { mutate, isPending } = useSetPaymentMethodActive();
  const typeLabel =
    PAYMENT_METHOD_TYPE_OPTIONS.find(
      (option) => option.value === paymentMethod.method_type
    )?.label ?? paymentMethod.method_type;

  return (
    <Flex
      justify="space-between"
      align="center"
      borderWidth="1px"
      borderRadius="md"
      px={4}
      py={3}
    >
      <Flex direction="column">
        <Text fontWeight="bold">{paymentMethod.name}</Text>
        <Text fontSize="sm" color="fg.muted">
          {typeLabel} ・ 還元率 {(paymentMethod.reward_rate * 100).toFixed(2)}%
        </Text>
      </Flex>
      <Flex align="center" gap={3}>
        <Badge colorPalette={paymentMethod.is_active ? 'green' : 'gray'}>
          {paymentMethod.is_active ? '有効' : '無効'}
        </Badge>
        <Button
          size="sm"
          variant="outline"
          loading={isPending}
          onClick={() =>
            mutate({
              id: paymentMethod.id,
              isActive: !paymentMethod.is_active,
            })
          }
        >
          {paymentMethod.is_active ? '無効化' : '有効化'}
        </Button>
      </Flex>
    </Flex>
  );
}

export default PaymentMethodItem;
