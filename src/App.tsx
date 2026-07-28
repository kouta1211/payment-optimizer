import { Flex } from '@chakra-ui/react';
import { Route, Routes } from 'react-router';
import ProtectedRoute from '@/components/ProtectedRoute';
import AppHeader from '@/components/organisms/AppHeader';
import Home from '@/components/pages/Home';
import Login from '@/components/pages/Login';
import PaymentMethods from '@/components/pages/PaymentMethods';
import Signup from '@/components/pages/Signup';
import Expenses from '@/components/pages/Expenses';
import Settings from '@/components/pages/Settings';
import DataOverview from '@/components/pages/DataOverview';

function App() {
  return (
    <Flex direction="column" minH="100svh" colorPalette="blue" bg="bg.muted">
      <AppHeader />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/payment-methods" element={<PaymentMethods />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/data-overview" element={<DataOverview />} />
        </Route>
      </Routes>
    </Flex>
  );
}

export default App;
