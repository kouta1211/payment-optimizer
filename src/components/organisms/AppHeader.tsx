import { Button, Flex, Heading, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router';
import { ColorModeButton } from '@/components/ui/color-mode';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

function AppHeader() {
  const { user } = useAuth();

  return (
    <Flex as="header" justify="space-between" align="center" px={6} py={4}>
      <Heading size="md">payment-optimizer</Heading>
      <Flex align="center" gap={4}>
        {user && (
          <>
            <RouterLink to="/">ホーム</RouterLink>
            <RouterLink to="/payment-methods">決済手段管理</RouterLink>
            <RouterLink to="/expenses">支出記録</RouterLink>
            <Text fontSize="sm">{user.email}</Text>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => supabase.auth.signOut()}
            >
              ログアウト
            </Button>
          </>
        )}
        <ColorModeButton />
      </Flex>
    </Flex>
  );
}

export default AppHeader;
