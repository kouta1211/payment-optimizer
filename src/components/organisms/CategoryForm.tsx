// TODO: カテゴリ登録フォーム(src/components/organisms/PaymentMethodForm.tsx の簡易版)。
// 入力項目は「カテゴリ名」1つだけ。zodスキーマは
// z.object({ name: z.string().min(1, 'カテゴリ名を入力してください') })。
// useCreateCategory()のmutateAsyncを呼び、成功したらreset()する。
// Card + Stack + FormField + Button の組み方はPaymentMethodForm.tsxがそのまま参考になる。

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import Card from '@/components/atoms/Card';
import FormField from '@/components/molecules/FormField';
import { useCreateCategory } from '@/hooks/useCategories';
import { Button, Heading, Stack, Text } from '@chakra-ui/react';

const categorySchema = z.object({
  name: z.string().min(1, 'カテゴリ名を入力してください'),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

function CategoryForm() {
  const { mutateAsync, isPending, error } = useCreateCategory();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
  });

  const onSubmit = async (values: CategoryFormValues) => {
    await mutateAsync({
      name: values.name,
    });
    reset();
  };

  return (
    <Card>
      <Stack gap={4}>
        <Heading size="md">カテゴリを登録</Heading>
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Stack gap={4}>
            <FormField
              label="カテゴリ名"
              error={errors.name?.message}
              registration={register('name')}
            />
            {error && <Text color="fg.error">{error.message}</Text>}
            <Button
              type="submit"
              loading={isSubmitting || isPending}
              alignSelf="start"
            >
              追加
            </Button>
          </Stack>
        </form>
      </Stack>
    </Card>
  );
}

export default CategoryForm;
