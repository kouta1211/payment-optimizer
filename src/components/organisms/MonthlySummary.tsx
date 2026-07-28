import { Center, SimpleGrid, Spinner, Stat } from '@chakra-ui/react';
import Card from '@/components/atoms/Card';
import { useExpenses } from '@/hooks/useExpenses';
import { usePaymentMethods } from '@/hooks/usePaymentMethods';
import {
  filterCurrentMonthExpenses,
  summarizeMonthlyExpenses,
} from '@/lib/expenseSummary';
import { summarizeMissedOptimization } from '@/lib/paymentOptimization';

function MonthlySummary() {
  const { data, isLoading } = useExpenses();
  const { data: paymentMethods } = usePaymentMethods();

  if (isLoading) {
    return (
      <Card>
        <Center py={8}>
          <Spinner />
        </Center>
      </Card>
    );
  }

  const { totalAmount, totalEffectiveAmount, savings } =
    summarizeMonthlyExpenses(data ?? []);
  const currentMonthExpense = filterCurrentMonthExpenses(data ?? []);
  const { missedCount, missedAmount } = summarizeMissedOptimization(
    currentMonthExpense,
    paymentMethods ?? []
  );

  return (
    <Card>
      <SimpleGrid columns={{ base: 2, md: 4 }} gap={{ base: 4, md: 8 }}>
        <Stat.Root>
          <Stat.Label>今月の支出合計</Stat.Label>
          <Stat.ValueText>¥{totalAmount.toLocaleString()}</Stat.ValueText>
        </Stat.Root>
        <Stat.Root>
          <Stat.Label>今月の実質支払額</Stat.Label>
          <Stat.ValueText>
            ¥{totalEffectiveAmount.toLocaleString()}
          </Stat.ValueText>
        </Stat.Root>
        <Stat.Root>
          <Stat.Label>還元による節約額</Stat.Label>
          <Stat.ValueText>¥{savings.toLocaleString()}</Stat.ValueText>
        </Stat.Root>
        {missedCount > 0 && (
          <Stat.Root>
            <Stat.Label>最適でない支払い</Stat.Label>
            <Stat.ValueText>
              {missedCount}件 / 機会損失 ¥{missedAmount.toLocaleString()}
            </Stat.ValueText>
          </Stat.Root>
        )}
      </SimpleGrid>
    </Card>
  );
}

export default MonthlySummary;
