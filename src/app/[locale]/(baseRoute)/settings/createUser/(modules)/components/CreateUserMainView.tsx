import { useCreateUserForm } from '@createUser/hooks';
import { useCreateUser } from '@createUser/services';
import { useRouter } from '@i18n/navigation';
import { FormWrapper } from '@panel/design';

import { FormFieldWrapper } from './FormFieldWrapper';
import { SubmitButton } from './SubmitButton';

export function CreateUserMainView() {
  const router = useRouter();
  const { form } = useCreateUserForm();

  const { mutateAsync, isPending } = useCreateUser();

  const formSubmitHandler = form.handleSubmit(newData => {
    mutateAsync({
      name: newData.name,
      authKey: newData.authKey,
      onSuccess: () => {
        router.back();
      },
    });
  });

  return (
    <FormWrapper form={form} className="w-full" onConfirm={formSubmitHandler}>
      <FormFieldWrapper form={form} />
      <SubmitButton isPending={isPending} />
    </FormWrapper>
  );
}
