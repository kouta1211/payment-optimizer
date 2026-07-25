import { Heading } from '@chakra-ui/react';
import PageContainer from '@/components/atoms/PageContainer';
import ExpenseForm from '@/components/organisms/ExpenseForm';
import ExpenseList from '@/components/organisms/ExpenseList';

function Expenses() {
  return (
    <PageContainer>
      <Heading size="2xl">支出記録</Heading>
      <ExpenseForm />
      <ExpenseList />
    </PageContainer>
  );
}

export default Expenses;
