import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link as RouterLink } from 'react-router';
import { z } from 'zod';
import { Button, Heading, Stack, Text } from '@chakra-ui/react';
import Card from '@/components/atoms/Card';
import FormField from '@/components/molecules/FormField';
import { supabase } from '@/lib/supabase';

const signupSchema = z.object({
  email: z.email('メールアドレスの形式が正しくありません'),
  password: z.string().min(6, '6文字以上で入力してください'),
});

type SignupFormValues = z.infer<typeof signupSchema>;

function SignupForm() {
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (values: SignupFormValues) => {
    setAuthError(null);
    const { error } = await supabase.auth.signUp(values);
    if (error) {
      setAuthError(error.message);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Card>
        <Stack gap={4}>
          <Heading size="lg">確認メールを送信しました</Heading>
          <Text>
            登録したメールアドレス宛に確認メールを送信しました。メール内のリンクをクリックしてから、
            <RouterLink to="/login">ログイン画面</RouterLink>
            にお進みください。
          </Text>
        </Stack>
      </Card>
    );
  }

  return (
    <Card>
      <Stack gap={6}>
        <Heading size="lg">サインアップ</Heading>
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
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
              サインアップ
            </Button>
          </Stack>
        </form>
      </Stack>
    </Card>
  );
}

export default SignupForm;
