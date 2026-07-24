// TODO: 支出一覧表示(src/components/organisms/expenseList.tsx と対応)。
// 読み込み中/エラー/0件/一覧の出し分けをして、ExpenseItemを並べる。

import { useExpenses } from '@/hooks/useExpenses';
import { Center, Spinner, Stack, Text } from '@chakra-ui/react';
import ExpenseItem from '@/components/molecules/ExpenseItem';
import { usePaymentMethods } from '@/hooks/usePaymentMethods';

function ExpenseList() {
  const { data, isLoading, isError, error } = useExpenses();
  const { data: paymentMethods } = usePaymentMethods();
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
    return <Text color="fg.muted">まだ支出が記録されていません。</Text>;
  }

  return (
    <Stack gap={3}>
      {data.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          paymentMethodName={
            paymentMethods?.find((pm) => pm.id === expense.payment_method_id)
              ?.name ?? ''
          }
        />
      ))}
    </Stack>
  );
}

export default ExpenseList;
