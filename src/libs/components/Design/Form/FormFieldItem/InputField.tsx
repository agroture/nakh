import { Language } from '@panel/types';
import { Input } from '@panel/ui';
import { cn, getLanguageDirection } from '@panel/utils';

import { ComponentProps } from 'react';
import { ControllerRenderProps, FieldValues, Path } from 'react-hook-form';

interface Props<T extends FieldValues> extends ComponentProps<'input'> {
  locale: Language;
  isFieldVisible: boolean;
  isFieldPrivate: boolean;
  field: ControllerRenderProps<T, Path<T>>;
}

export function InputField<T extends FieldValues>({
  locale,
  type,
  field,
  isFieldVisible,
  isFieldPrivate,
  ...restProps
}: Props<T>) {
  const isLTR = type === 'number';
  const direction = isLTR ? 'ltr' : getLanguageDirection(locale);

  return (
    <Input
      dir={type == 'number' ? 'ltr' : getLanguageDirection(locale)}
      className={cn(
        'border-primary/20 placeholder:text-primary/30 relative h-fit w-full rounded-2xl bg-transparent text-base font-medium tracking-wider placeholder:text-sm placeholder:capitalize dark:border-slate-600 dark:text-slate-300 dark:placeholder:text-slate-50/20',
        direction === 'ltr' ? 'pr-10 pl-4' : 'pr-4 pl-10',
        isFieldPrivate && (direction === 'ltr' ? 'pl-14' : 'pr-14'),
      )}
      type={isFieldPrivate ? (isFieldVisible ? 'text' : 'password') : type}
      {...restProps}
      {...field}
      onChange={e => {
        field.onChange(e);
        restProps.onChange?.(e);
      }}
    />
  );
}
