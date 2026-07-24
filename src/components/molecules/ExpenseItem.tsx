// TODO: 支出1件分の表示(src/components/molecules/expenseItem.tsx と対応)。
// 金額(amount)・実質支払額(effective_amount)・カテゴリ・店舗・支払日・使用カード名を表示する。

import { Flex, Text } from '@chakra-ui/react';
import type { Expense } from '@/types/expense';

function ExpenseItem({
  expense,
  paymentMethodName,
}: {
  expense: Expense;
  paymentMethodName: string;
}) {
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
        <Text fontWeight="bold">
          {expense.category} ・ {expense.store}
        </Text>
        <Text fontSize="sm" color="fg.muted">
          {expense.paid_at} ・ {paymentMethodName}
        </Text>
      </Flex>
      <Flex direction="column" align="end">
        <Text fontWeight="bold">
          実質 ¥{expense.effective_amount.toLocaleString()}
        </Text>
        <Text fontSize="sm" color="fg.muted">
          額面 ¥{expense.amount.toLocaleString()}
        </Text>
      </Flex>
    </Flex>
  );
}

export default ExpenseItem;
