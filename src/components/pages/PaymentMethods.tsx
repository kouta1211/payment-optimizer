import { Container, Heading, Stack } from '@chakra-ui/react';
import PaymentMethodForm from '@/components/organisms/PaymentMethodForm';
import PaymentMethodList from '@/components/organisms/PaymentMethodList';

function PaymentMethods() {
  return (
    <Container maxW="container.md" py={16}>
      <Stack gap={8}>
        <Heading size="2xl">決済手段の管理</Heading>
        <PaymentMethodForm />
        <PaymentMethodList />
      </Stack>
    </Container>
  );
}

export default PaymentMethods;
