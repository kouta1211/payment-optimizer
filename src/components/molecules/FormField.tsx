import { Field, Input } from '@chakra-ui/react';
import type { ComponentProps } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

interface FormFieldProps extends Omit<ComponentProps<typeof Input>, 'type'> {
  label: string;
  type?: string;
  error?: string;
  registration: UseFormRegisterReturn;
}

function FormField({
  label,
  type = 'text',
  error,
  registration,
  ...inputProps
}: FormFieldProps) {
  return (
    <Field.Root invalid={!!error}>
      <Field.Label>{label}</Field.Label>
      <Input type={type} {...inputProps} {...registration} />
      <Field.ErrorText>{error}</Field.ErrorText>
    </Field.Root>
  );
}

export default FormField;
