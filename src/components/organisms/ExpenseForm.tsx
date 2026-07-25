// TODO: 支出登録フォーム(src/components/organisms/PaymentMethodForm.tsx と対応)。
// 使用カードの選択肢はusePaymentMethods()から取得し、is_activeなものだけに絞る。
// 金額・カテゴリ・店舗・支払日(type="date")・メモを入力する。

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button, Heading, Stack, Text } from '@chakra-ui/react';
import Card from '@/components/atoms/Card';
import FormField from '@/components/molecules/FormField';
import SelectField from '@/components/molecules/SelectField';
import { useCreateExpense } from '@/hooks/useExpenses';
import { usePaymentMethods } from '@/hooks/usePaymentMethods';

const expenseSchema = z.object({
  paymentMethodId: z.string().min(1, '決済方法を入力してください'),
  amount: z.number().gt(0, '0より大きい値を入力してください'),
  category: z.string().min(1, '種類を入力してください'),
  store: z.string().min(1, '店名を入力してください'),
  paidAt: z.string(),
  memo: z.string(),
});

type ExpenseFormValues = z.infer<typeof expenseSchema>;

function ExpenseForm() {
  const { mutateAsync, isPending, error } = useCreateExpense();
  const { data: paymentMethods } = usePaymentMethods();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema),
    defaultValues: { paidAt: new Date().toISOString().slice(0, 10) },
  });

  const onSubmit = async (values: ExpenseFormValues) => {
    const selectedPaymentMethod = paymentMethods?.find(
      (pm) => pm.id === values.paymentMethodId
    );
    await mutateAsync({
      payment_method_id: values.paymentMethodId,
      amount: values.amount,
      reward_rate_applied: selectedPaymentMethod?.reward_rate ?? 0,
      category: values.category,
      store: values.store,
      paid_at: values.paidAt,
      memo: values.memo,
    });
    reset();
  };

  const paymentMethodOptions = (paymentMethods ?? [])
    .filter((pm) => pm.is_active)
    .map((pm) => ({ value: pm.id, label: pm.name }));

  return (
    <Card>
      <Stack gap={4}>
        <Heading size="md">支出記録</Heading>
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Stack gap={4}>
            <SelectField
              label="使用したカード"
              options={paymentMethodOptions}
              error={errors.paymentMethodId?.message}
              registration={register('paymentMethodId')}
            />
            <FormField
              label="金額"
              type="number"
              min={0}
              error={errors.amount?.message}
              registration={register('amount', { valueAsNumber: true })}
            />
            <FormField
              label="カテゴリ"
              error={errors.category?.message}
              registration={register('category')}
            />
            <FormField
              label="店舗"
              error={errors.store?.message}
              registration={register('store')}
            />
            <FormField
              label="支払日"
              type="date"
              error={errors.paidAt?.message}
              registration={register('paidAt')}
            />
            <FormField
              label="メモ"
              error={errors.memo?.message}
              registration={register('memo')}
            />
            {error && <Text color="fg.error">{error.message}</Text>}
            <Button
              type="submit"
              loading={isSubmitting || isPending}
              alignSelf="start"
            >
              記録する
            </Button>
          </Stack>
        </form>
      </Stack>
    </Card>
  );
}

export default ExpenseForm;
