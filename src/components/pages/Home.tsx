import { Container, Heading, VStack } from '@chakra-ui/react';
import MonthlySummary from '@/components/organisms/MonthlySummary';

function Home() {
  return (
    <Container maxW="container.md" py={16}>
      <VStack gap={4} align="start">
        <Heading size="2xl">payment-optimizer</Heading>
        <MonthlySummary />
      </VStack>
    </Container>
  );
}

export default Home;
