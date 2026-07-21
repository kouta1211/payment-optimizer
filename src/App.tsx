import { Flex, Heading } from '@chakra-ui/react';
import { Route, Routes } from 'react-router';
import { ColorModeButton } from '@/components/ui/color-mode';
import Home from '@/pages/Home';

function App() {
  return (
    <Flex direction="column" minH="100svh">
      <Flex as="header" justify="space-between" align="center" px={6} py={4}>
        <Heading size="md">payment-optimizer</Heading>
        <ColorModeButton />
      </Flex>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Flex>
  );
}

export default App;
