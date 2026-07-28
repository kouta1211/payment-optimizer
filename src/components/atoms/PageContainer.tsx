import { Container, Stack } from '@chakra-ui/react';
import type { ReactNode } from 'react';

function PageContainer({ children }: { children: ReactNode }) {
  return (
    <Container maxW="container.md" py={{ base: 8, md: 16 }}>
      <Stack gap={8}>{children}</Stack>
    </Container>
  );
}

export default PageContainer;
