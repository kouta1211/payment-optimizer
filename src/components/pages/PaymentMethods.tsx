import { Heading } from '@chakra-ui/react';
import PageContainer from '@/components/atoms/PageContainer';
import PaymentMethodForm from '@/components/organisms/PaymentMethodForm';
import PaymentMethodList from '@/components/organisms/PaymentMethodList';

function PaymentMethods() {
  return (
    <PageContainer>
      <Heading size="2xl">決済手段の管理</Heading>
      <PaymentMethodForm />
      <PaymentMethodList />
    </PageContainer>
  );
}

export default PaymentMethods;
