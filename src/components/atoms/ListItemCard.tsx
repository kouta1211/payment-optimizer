import { Flex } from '@chakra-ui/react';
import type { ReactNode } from 'react';

function ListItemCard({ children }: { children: ReactNode }) {
  return (
    <Flex
      justify="space-between"
      align="center"
      bg="bg.panel"
      borderWidth="1px"
      borderRadius="md"
      px={4}
      py={3}
      boxShadow="sm"
      transition="box-shadow 0.2s, border-color 0.2s"
      _hover={{ borderColor: 'colorPalette.solid', boxShadow: 'md' }}
    >
      {children}
    </Flex>
  );
}

export default ListItemCard;
