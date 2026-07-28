import { Badge, Button, Flex, Text } from '@chakra-ui/react';
import ListItemCard from '@/components/atoms/ListItemCard';
import type { Expense } from '@/types/expense';
import { useDeleteExpense } from '@/hooks/useExpenses';

function ExpenseItem({
  expense,
  paymentMethodName,
  isOptimal,
}: {
  expense: Expense;
  paymentMethodName: string;
  isOptimal: boolean;
}) {
  const { mutate, isPending } = useDeleteExpense();
  return (
    <ListItemCard>
      <Flex direction="column">
        <Text fontWeight="bold">
          {expense.category} ・ {expense.store}
        </Text>
        <Text fontSize="sm" color="fg.muted">
          {expense.paid_at} ・ {paymentMethodName}
        </Text>
        {!isOptimal ? (
          <Badge colorPalette="orange">他のカードがお得でした</Badge>
        ) : null}
      </Flex>
      <Flex align="center" gap={3} wrap="wrap">
        <Flex direction="column" align="end">
          <Text fontWeight="bold">
            実質 ¥{expense.effective_amount.toLocaleString()}
          </Text>
          <Text fontSize="sm" color="fg.muted">
            額面 ¥{expense.amount.toLocaleString()}
          </Text>
        </Flex>
        <Button
          size="sm"
          variant="outline"
          loading={isPending}
          onClick={() => {
            if (window.confirm('この支出を削除しますか?')) {
              mutate(expense.id);
            }
          }}
        >
          削除
        </Button>
      </Flex>
    </ListItemCard>
  );
}
export default ExpenseItem;
