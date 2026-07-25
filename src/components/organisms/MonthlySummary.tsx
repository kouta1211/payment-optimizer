// TODO: 今月の集計表示(src/components/organisms/PaymentMethodList.tsx 等と対応)。
// useExpenses()で一覧を取得し、src/lib/expenseSummary.ts の関数で集計してから、
// Stat.Root / Stat.Label / Stat.ValueText を3セット(支出合計・実質支払額合計・節約額)
// 並べて表示する。読み込み中はSpinner等を出す。金額表示は ¥ + toLocaleString() を使う。

import { Center, Flex, Spinner, Stat } from '@chakra-ui/react';
import Card from '@/components/atoms/Card';
import { useExpenses } from '@/hooks/useExpenses';
import { summarizeMonthlyExpenses } from '@/lib/expenseSummary';

function MonthlySummary() {
  const { data, isLoading } = useExpenses();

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

  return (
    <Card>
      <Flex gap={8}>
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
      </Flex>
    </Card>
  );
}

export default MonthlySummary;
