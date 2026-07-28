import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button, Field, Heading, Input, Stack, Text } from '@chakra-ui/react';
import Card from '@/components/atoms/Card';
import FormField from '@/components/molecules/FormField';
import SelectField from '@/components/molecules/SelectField';
import { useCategories } from '@/hooks/useCategories';
import { useCreateExpense } from '@/hooks/useExpenses';
import { usePaymentMethods } from '@/hooks/usePaymentMethods';
import RecommendedPaymentMethod from '@/components/molecules/RecommendedPaymentMethod';
import {
  getEffectiveRewardRate,
  getOptimalPaymentMethod,
  getOptimalRewardRate,
} from '@/lib/paymentOptimization';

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
  const { data: categories } = useCategories();
  const categoryOptions = [
    { value: '', label: '選択してください' },
    ...(categories ?? []).map((category) => ({
      value: category.name,
      label: category.name,
    })),
  ];
  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema),
    defaultValues: { paidAt: new Date().toISOString().slice(0, 10) },
  });

  const category = watch('category');
  const isActivePaymentMethods = (paymentMethods ?? []).filter(
    (paymentMethod) => paymentMethod.is_active
  );
  const recommendedPaymentMethod = getOptimalPaymentMethod(
    isActivePaymentMethods,
    category
  );
  const recommendedRewardRate = getOptimalRewardRate(
    isActivePaymentMethods,
    category
  );

  const onSubmit = async (values: ExpenseFormValues) => {
    const selectedPaymentMethod = paymentMethods?.find(
      (pm) => pm.id === values.paymentMethodId
    );
    await mutateAsync({
      payment_method_id: values.paymentMethodId,
      amount: values.amount,
      reward_rate_applied: selectedPaymentMethod
        ? getEffectiveRewardRate(selectedPaymentMethod, values.category)
        : 0,

      category: values.category,
      store: values.store,
      paid_at: values.paidAt,
      memo: values.memo,
    });
    reset();
  };

  const paymentMethodOptions = [
    { value: '', label: '選択してください' },
    ...(paymentMethods ?? [])
      .filter((pm) => pm.is_active)
      .map((pm) => ({ value: pm.id, label: pm.name })),
  ];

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
            <Controller
              name="amount"
              control={control}
              render={({ field }) => (
                <Field.Root invalid={!!errors.amount}>
                  <Field.Label>金額</Field.Label>
                  <Input
                    type="text"
                    inputMode="numeric"
                    value={
                      field.value !== undefined
                        ? field.value.toLocaleString()
                        : ''
                    }

                    onChange={(e) => {
                      const digitsOnly = e.target.value.replace(/[^0-9]/g, '');
                      field.onChange(
                        digitsOnly === '' ? undefined : Number(digitsOnly)
                      );
                    }}
                    onBlur={field.onBlur}
                  />
                  <Field.ErrorText>{errors.amount?.message}</Field.ErrorText>
                </Field.Root>
              )}
            />
            <SelectField
              label="カテゴリ"
              options={categoryOptions}
              error={errors.category?.message}
              registration={register('category')}
            />
            <RecommendedPaymentMethod
              paymentMethod={recommendedPaymentMethod}
              rewardRate={recommendedRewardRate}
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
