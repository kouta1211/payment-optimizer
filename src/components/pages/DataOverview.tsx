import { Heading, Tabs } from '@chakra-ui/react';
import PageContainer from '@/components/atoms/PageContainer';
import CategoryList from '@/components/organisms/CategoryList';
import ExpenseList from '@/components/organisms/ExpenseList';
import PaymentMethodList from '@/components/organisms/PaymentMethodList';

function DataOverview() {
  return (
    <PageContainer>
      <Heading size="2xl">データ確認</Heading>
      <Tabs.Root defaultValue="categories">
        <Tabs.List>
          <Tabs.Trigger value="categories">カテゴリ</Tabs.Trigger>
          <Tabs.Trigger value="paymentMethods">決済手段</Tabs.Trigger>
          <Tabs.Trigger value="expenses">支出</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="categories">
          <CategoryList />
        </Tabs.Content>
        <Tabs.Content value="paymentMethods">
          <PaymentMethodList />
        </Tabs.Content>
        <Tabs.Content value="expenses">
          <ExpenseList />
        </Tabs.Content>
      </Tabs.Root>
    </PageContainer>
  );
}

export default DataOverview;
