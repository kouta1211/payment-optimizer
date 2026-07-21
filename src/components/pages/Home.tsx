import { Container, Heading, Text, VStack } from '@chakra-ui/react';

function Home() {
  return (
    <Container maxW="container.md" py={16}>
      <VStack gap={4} align="start">
        <Heading size="2xl">payment-optimizer</Heading>
        <Text>Chakra UI と React Router のセットアップが完了しました。</Text>
      </VStack>
    </Container>
  );
}

export default Home;
