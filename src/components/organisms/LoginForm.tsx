import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { z } from 'zod';
import { Box, Button, Heading, Stack, Text } from '@chakra-ui/react';
import FormField from '@/components/molecules/FormField';
import { supabase } from '@/lib/supabase';

const loginSchema = z.object({
  email: z.email('メールアドレスの形式が正しくありません'),
  password: z.string().min(1, 'パスワードを入力してください'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginForm() {
  const navigate = useNavigate();
  const [authError, setAuthError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    const { error } = await supabase.auth.signInWithPassword(values);
    if (error) {
      setAuthError(error.message);
      return;
    }
    navigate('/');
  };

  return (
    <Stack gap={6}>
      <Heading size="lg">ログイン</Heading>
      <Box as="form" onSubmit={handleSubmit(onSubmit)}>
        <Stack gap={4}>
          <FormField
            label="メールアドレス"
            type="email"
            error={errors.email?.message}
            registration={register('email')}
          />
          <FormField
            label="パスワード"
            type="password"
            error={errors.password?.message}
            registration={register('password')}
          />
          {authError && <Text color="fg.error">{authError}</Text>}
          <Button type="submit" loading={isSubmitting}>
            ログイン
          </Button>
        </Stack>
      </Box>
    </Stack>
  );
}

export default LoginForm;
