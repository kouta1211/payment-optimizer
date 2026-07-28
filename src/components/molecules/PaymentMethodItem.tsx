import { Badge, Button, Flex, Text } from '@chakra-ui/react';
import ListItemCard from '@/components/atoms/ListItemCard';
import {
  useDeletePaymentMethod,
  useSetPaymentMethodActive,
} from '@/hooks/usePaymentMethods';
import { PAYMENT_METHOD_TYPE_OPTIONS } from '@/types/paymentMethod';
import type { PaymentMethod } from '@/types/paymentMethod';

function PaymentMethodItem({
  paymentMethod,
}: {
  paymentMethod: PaymentMethod;
}) {
  const { mutate, isPending } = useSetPaymentMethodActive();
  const {
    mutate: deleteMutate,
    isPending: deleteIsPending,
    error: deleteError,
  } = useDeletePaymentMethod();
  const typeLabel =
    PAYMENT_METHOD_TYPE_OPTIONS.find(
      (option) => option.value === paymentMethod.method_type
    )?.label ?? paymentMethod.method_type;

  return (
    <ListItemCard>
      <Flex direction="column">
        <Text fontWeight="bold">{paymentMethod.name}</Text>
        <Text fontSize="sm" color="fg.muted">
          {typeLabel} ・ 還元率 {(paymentMethod.reward_rate * 100).toFixed(2)}%
        </Text>
        {paymentMethod.bonus_category != null &&
          paymentMethod.bonus_reward_rate != null && (
            <Text>
              得意カテゴリ {paymentMethod.bonus_category}:{' '}
              そのカテゴリでの還元率{' '}
              {(paymentMethod.bonus_reward_rate * 100).toFixed(2)}%
            </Text>
          )}
      </Flex>
      <Flex align="center" gap={3} wrap="wrap">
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
        <Button
          size="sm"
          variant="outline"
          loading={deleteIsPending}
          onClick={() => {
            if (window.confirm('このカードを削除しますか?')) {
              deleteMutate(paymentMethod.id);
            }
          }}
        >
          削除
        </Button>
        {deleteError && (
          <Text color="fg.error" fontSize="sm">
            このカードは支出記録で使用されているため削除できません。無効化をご利用ください。
          </Text>
        )}
      </Flex>
    </ListItemCard>
  );
}

export default PaymentMethodItem;
