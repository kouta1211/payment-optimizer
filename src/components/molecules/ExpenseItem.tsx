import { Flex, Text } from '@chakra-ui/react';
import ListItemCard from '@/components/atoms/ListItemCard';
import type { Expense } from '@/types/expense';

function ExpenseItem({
  expense,
  paymentMethodName,
}: {
  expense: Expense;
  paymentMethodName: string;
}) {
  return (
    <ListItemCard>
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
    </ListItemCard>
  );
}

export default ExpenseItem;
