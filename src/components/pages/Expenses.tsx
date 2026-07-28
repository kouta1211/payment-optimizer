import { Heading } from '@chakra-ui/react';
import PageContainer from '@/components/atoms/PageContainer';
import ExpenseForm from '@/components/organisms/ExpenseForm';

function Expenses() {
  return (
    <PageContainer>
      <Heading size="2xl">支出記録</Heading>
      <ExpenseForm />
    </PageContainer>
  );
}

export default Expenses;
