import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button, Heading, Stack, Text } from '@chakra-ui/react';
import Card from '@/components/atoms/Card';
import FormField from '@/components/molecules/FormField';
import SelectField from '@/components/molecules/SelectField';
import { useCategories } from '@/hooks/useCategories';
import { useCreatePaymentMethod } from '@/hooks/usePaymentMethods';
import { PAYMENT_METHOD_TYPE_OPTIONS } from '@/types/paymentMethod';

const paymentMethodSchema = z
  .object({
    name: z.string().min(1, 'カード名を入力してください'),
    methodType: z.enum([
      'credit_card',
      'debit_card',
      'e_money',
      'qr_payment',
      'cash',
    ]),
    rewardRatePercent: z
      .number()
      .min(0, '0以上で入力してください')
      .max(100, '100以下で入力してください'),
    bonusCategory: z.string(),
    bonusRewardRatePercent: z
      .number()
      .min(0, '0より大きい値で入力してください')
      .max(100, '100以下で入力してください'),
  })
  .refine(
    (values) => {
      const isBonusCategorySet = values.bonusCategory !== '';
      const isBonusRewardRateSet = values.bonusRewardRatePercent > 0;
      return isBonusCategorySet === isBonusRewardRateSet;
    },
    {
      message: '得意カテゴリと還元率は両方入力してください',
      path: ['bonusRewardRatePercent'],
    }
  );

type PaymentMethodFormValues = z.infer<typeof paymentMethodSchema>;

function PaymentMethodForm() {
  const { mutateAsync, isPending, error } = useCreatePaymentMethod();
  const { data: categories } = useCategories();
  const categoryOptions = [
    { value: '', label: '未設定' },
    ...(categories ?? []).map((category) => ({
      value: category.name,
      label: category.name,
    })),
  ];
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PaymentMethodFormValues>({
    resolver: zodResolver(paymentMethodSchema),
    defaultValues: {
      methodType: 'credit_card',
      rewardRatePercent: 0,
      bonusCategory: '',
      bonusRewardRatePercent: 0,
    },
  });

  const onSubmit = async (values: PaymentMethodFormValues) => {
    await mutateAsync({
      name: values.name,
      methodType: values.methodType,
      rewardRate: values.rewardRatePercent / 100,
      bonusCategory: values.bonusCategory === '' ? null : values.bonusCategory,
      bonusRewardRate:
        values.bonusCategory === ''
          ? null
          : values.bonusRewardRatePercent / 100,
    });
    reset();
  };

  return (
    <Card>
      <Stack gap={4}>
        <Heading size="md">カードを登録</Heading>
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Stack gap={4}>
            <FormField
              label="カード名"
              error={errors.name?.message}
              registration={register('name')}
            />
            <SelectField
              label="種別"
              options={PAYMENT_METHOD_TYPE_OPTIONS}
              error={errors.methodType?.message}
              registration={register('methodType')}
            />
            <FormField
              label="還元率(%)"
              type="number"
              step="0.01"
              min={0}
              max={100}
              error={errors.rewardRatePercent?.message}
              registration={register('rewardRatePercent', {
                valueAsNumber: true,
              })}
            />
            <SelectField
              label="得意カテゴリ(任意)"
              options={categoryOptions}
              error={errors.bonusCategory?.message}
              registration={register('bonusCategory')}
            />
            <FormField
              label="そのカテゴリでの還元率(%)"
              type="number"
              step="0.01"
              min={0}
              max={100}
              error={errors.bonusRewardRatePercent?.message}
              registration={register('bonusRewardRatePercent', {
                valueAsNumber: true,
              })}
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

export default PaymentMethodForm;
