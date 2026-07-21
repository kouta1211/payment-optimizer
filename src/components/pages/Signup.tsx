import { Container, Stack, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router';
import SignupForm from '@/components/organisms/SignupForm';

function Signup() {
  return (
    <Container maxW="sm" py={16}>
      <Stack gap={6}>
        <SignupForm />
        <Text>
          既にアカウントをお持ちの場合は{' '}
          <RouterLink to="/login">こちら</RouterLink>
        </Text>
      </Stack>
    </Container>
  );
}

export default Signup;
