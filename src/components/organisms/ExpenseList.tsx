import { useExpenses } from '@/hooks/useExpenses';
import { Center, Spinner, Stack, Text } from '@chakra-ui/react';
import ExpenseItem from '@/components/molecules/ExpenseItem';
import { usePaymentMethods } from '@/hooks/usePaymentMethods';
import {
  getOptimalRewardRate,
  isOptimalExpense,
} from '@/lib/paymentOptimization';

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
      {data.map((expense) => {
        const optimalRewardRate = getOptimalRewardRate(
          paymentMethods ?? [],
          expense.category
        );
        const isOptimal = isOptimalExpense(expense, optimalRewardRate);
        return (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            paymentMethodName={
              paymentMethods?.find((pm) => pm.id === expense.payment_method_id)
                ?.name ?? ''
            }
            isOptimal={isOptimal}
          />
        );
      })}
    </Stack>
  );
}

export default ExpenseList;
