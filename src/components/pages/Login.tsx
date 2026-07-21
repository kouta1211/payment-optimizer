import { Container, Stack, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router';
import LoginForm from '@/components/organisms/LoginForm';

function Login() {
  return (
    <Container maxW="sm" py={16}>
      <Stack gap={6}>
        <LoginForm />
        <Text>
          アカウントをお持ちでない場合は{' '}
          <RouterLink to="/signup">こちら</RouterLink>
        </Text>
      </Stack>
    </Container>
  );
}

export default Login;
