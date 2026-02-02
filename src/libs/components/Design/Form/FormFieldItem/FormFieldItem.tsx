import { FormControl, FormField, FormItem } from '@panel/ui';
import { getLanguageDirection } from '@panel/utils';
import { useLocale } from 'next-intl';

import { ComponentProps, Dispatch, SetStateAction } from 'react';
import type { Control, FieldValues, Path } from 'react-hook-form';

import { FieldError } from './FieldError';
import { InputAdornment } from './InputAdornment';
import { InputField } from './InputField';
import { PrivateModeIcon } from './PrivateModeIcon';

interface Props<T extends FieldValues> extends ComponentProps<'input'> {
  fieldName: Path<T>;
  adornment?: React.ReactNode;
  isFieldPrivate?: boolean;
  isFieldVisible?: boolean;
  formControl: Control<T, any> | undefined;
  setIsFieldVisible?: Dispatch<SetStateAction<boolean>>;
}

export function FormFieldItem<T extends FieldValues>({
  fieldName,
  adornment,
  formControl,
  isFieldPrivate = false,
  isFieldVisible = false,
  setIsFieldVisible,
  ...restProps
}: Props<T>) {
  const locale = useLocale();

  return (
    <FormField
      name={fieldName}
      control={formControl}
      render={({ field, fieldState }) => (
        <FormItem className="flex w-full flex-col gap-2 overflow-hidden">
          <FormControl>
            <div
              dir={getLanguageDirection(locale)}
              className="group relative z-40 w-full"
            >
              <InputAdornment
                adornment={adornment}
                touched={!!field.value}
                isNumberInput={restProps.type == 'number'}
              />
              <InputField
                field={field}
                locale={locale}
                isFieldVisible={isFieldVisible}
                isFieldPrivate={isFieldPrivate}
                {...restProps}
              />
              {isFieldPrivate && (
                <PrivateModeIcon
                  isFieldVisible={isFieldVisible}
                  setIsFieldVisible={setIsFieldVisible}
                />
              )}
            </div>
          </FormControl>
          <FieldError fieldState={fieldState} />
        </FormItem>
      )}
    />
  );
}
