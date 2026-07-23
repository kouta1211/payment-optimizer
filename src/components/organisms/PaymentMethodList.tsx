import { Center, Spinner, Stack, Text } from '@chakra-ui/react';
import PaymentMethodItem from '@/components/molecules/PaymentMethodItem';
import { usePaymentMethods } from '@/hooks/usePaymentMethods';

function PaymentMethodList() {
  const { data, isLoading, isError, error } = usePaymentMethods();

  if (isLoading) {
    return (
      <Center py={8}>
        <Spinner />
      </Center>
    );
  }

  if (isError) {
    return (
      <Text color="fg.error">読み込みに失敗しました: {error.message}</Text>
    );
  }

  if (!data || data.length === 0) {
    return <Text color="fg.muted">まだ決済手段が登録されていません。</Text>;
  }

  return (
    <Stack gap={3}>
      {data.map((paymentMethod) => (
        <PaymentMethodItem
          key={paymentMethod.id}
          paymentMethod={paymentMethod}
        />
      ))}
    </Stack>
  );
}

export default PaymentMethodList;
