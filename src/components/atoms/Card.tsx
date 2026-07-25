import { Box } from '@chakra-ui/react';
import type { ReactNode } from 'react';

function Card({ children }: { children: ReactNode }) {
  return (
    <Box bg="bg.panel" borderRadius="lg" boxShadow="sm" p={6}>
      {children}
    </Box>
  );
}

export default Card;
