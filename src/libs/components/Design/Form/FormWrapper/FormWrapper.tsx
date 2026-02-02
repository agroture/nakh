import { Form } from '@panel/ui';
import { cn, getLanguageDirection } from '@panel/utils';
import { useLocale } from 'next-intl';

import type { FieldValues } from 'react-hook-form';

import type { FormWrapperProps } from './generics';

export function FormWrapper<T extends FieldValues>({
  form,
  children,
  className,
  onConfirm,
}: FormWrapperProps<T>) {
  const locale = useLocale();

  return (
    <Form {...form}>
      <form
        encType=""
        dir={getLanguageDirection(locale)}
        className={cn(
          'flex h-full w-full flex-col items-center justify-center',
          className,
        )}
        onSubmit={onConfirm}
      >
        {children}
      </form>
    </Form>
  );
}
