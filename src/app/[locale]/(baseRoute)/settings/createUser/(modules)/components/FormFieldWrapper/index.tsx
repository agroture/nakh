import type { CreateUserForm } from '@createUser/generics';

import { AuthNameField } from './AuthNameField';
import { UserNameField } from './UserNameField';

interface Props {
  form: CreateUserForm;
}

export function FormFieldWrapper({ form }: Props) {
  return (
    <div className="flex w-full flex-col gap-4 px-2 pt-4">
      <AuthNameField form={form} />
      <UserNameField form={form} />
    </div>
  );
}
