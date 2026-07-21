import { Center, Spinner } from '@chakra-ui/react';
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';

function ProtectedRoute() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <Center h="100svh">
        <Spinner />
      </Center>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
