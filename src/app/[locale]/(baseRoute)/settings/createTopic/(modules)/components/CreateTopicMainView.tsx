import { useCreateTopicForm } from '@createTopic/hooks';
import { useCreateTopic } from '@createTopic/services';
import { useRouter } from '@i18n/navigation';
import { FormWrapper } from '@panel/design';

import { SubmitButton } from './SubmitButton';
import { TopicNameField } from './TopicNameField';

export function CreateTopicMainView() {
  const router = useRouter();
  const { form } = useCreateTopicForm();

  const { mutateAsync, isPending } = useCreateTopic();

  const formSubmitHandler = form.handleSubmit(newData => {
    mutateAsync({
      name: newData.newName,
      onSuccess: () => {
        router.back();
      },
    });
  });

  return (
    <FormWrapper form={form} className="w-full" onConfirm={formSubmitHandler}>
      <div className="flex w-full flex-col gap-4 px-2 pt-4">
        <TopicNameField form={form} />
      </div>
      <SubmitButton isPending={isPending} />
    </FormWrapper>
  );
}
