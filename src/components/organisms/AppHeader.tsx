import { Button, Flex, Heading, Link, Text } from '@chakra-ui/react';
import { Link as RouterLink, useLocation } from 'react-router';
import { ColorModeButton } from '@/components/ui/color-mode';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

const NAV_LINKS = [
  { to: '/', label: 'ホーム' },
  { to: '/payment-methods', label: '決済手段管理' },
  { to: '/expenses', label: '支出記録' },
];

function AppHeader() {
  const { user } = useAuth();
  const location = useLocation();

  return (
    <Flex
      as="header"
      justify="space-between"
      align="center"
      px={6}
      py={4}
      bg="colorPalette.solid"
      color="white"
      boxShadow="sm"
    >
      <Heading size="md">キャッシュレス最適化</Heading>
      <Flex align="center" gap={4}>
        {user && (
          <>
            {NAV_LINKS.map((navLink) => {
              const isActive = location.pathname === navLink.to;
              return (
                <Link
                  key={navLink.to}
                  asChild
                  fontWeight={isActive ? 'bold' : 'normal'}
                  color={isActive ? 'white' : 'blue.100'}
                >
                  <RouterLink to={navLink.to}>{navLink.label}</RouterLink>
                </Link>
              );
            })}
            <Text fontSize="sm">{user.email}</Text>
            <Button
              size="sm"
              variant="ghost"
              color="white"
              _hover={{ bg: 'whiteAlpha.300' }}
              onClick={() => supabase.auth.signOut()}
            >
              ログアウト
            </Button>
          </>
        )}
        <ColorModeButton color="white" _hover={{ bg: 'whiteAlpha.300' }} />
      </Flex>
    </Flex>
  );
}

export default AppHeader;
