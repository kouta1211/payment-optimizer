import { Button, Flex, Heading, Link, Text } from '@chakra-ui/react';
import { Link as RouterLink, useLocation } from 'react-router';
import { ColorModeButton } from '@/components/ui/color-mode';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

const NAV_LINKS = [
  { to: '/', label: 'ホーム' },
  { to: '/payment-methods', label: '決済手段管理' },
  { to: '/expenses', label: '支出記録' },
  { to: '/settings', label: '設定' },
  { to: '/data-overview', label: 'データ確認' },
];

function AppHeader() {
  const { user } = useAuth();
  const location = useLocation();

  return (
    <Flex
      as="header"
      direction={{ base: 'column', md: 'row' }}
      justify="space-between"
      align={{ base: 'stretch', md: 'center' }}
      gap={{ base: 3, md: 0 }}
      px={6}
      py={4}
      bg="colorPalette.solid"
      color="white"
      boxShadow="sm"
    >
      <Heading size="md">キャッシュレス最適化</Heading>
      <Flex
        align="center"
        wrap="wrap"
        gap={{ base: 2, md: 4 }}
        justify={{ base: 'center', md: 'flex-end' }}
      >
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
            <Text fontSize="sm" display={{ base: 'none', md: 'block' }}>
              {user.email}
            </Text>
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
