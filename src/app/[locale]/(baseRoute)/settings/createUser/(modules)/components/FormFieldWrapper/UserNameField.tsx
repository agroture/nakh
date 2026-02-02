import type { CreateUserForm } from '@createUser/generics';
import { FormFieldItem, Icon, RowItem } from '@panel/design';
import { useTranslations } from 'next-intl';

interface Props {
  form: CreateUserForm;
}

export function UserNameField({ form }: Props) {
  const t = useTranslations('createUser.main.name');

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <RowItem
        classNames={{
          main: 'py-0',
        }}
        head={{
          title: t('title'),
        }}
      />
      <FormFieldItem
        autoFocus={false}
        fieldName={'name'}
        formControl={form.control}
        adornment={<Icon name="User" size="lg" color="current" />}
        placeholder={t('placeholder')}
      />
    </div>
  );
}
