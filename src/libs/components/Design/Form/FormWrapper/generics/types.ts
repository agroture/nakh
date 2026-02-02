import type { ComponentProps, FormEventHandler } from 'react';
import type { FieldValues, UseFormReturn } from 'react-hook-form';

export interface FormWrapperProps<
  T extends FieldValues,
> extends ComponentProps<'form'> {
  children: React.ReactNode;
  className?: string;
  form: UseFormReturn<T, unknown>;
  onConfirm?: FormEventHandler<HTMLFormElement>;
}
