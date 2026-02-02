import type { AllTopicWithMsgDTO } from '@allTopic/generics';
import { useDeleteTopic } from '@deleteTopic/services';
import { useRouter } from 'next/navigation';
import { useImmer } from 'use-immer';

import { SelectTopicRowItem } from './SelectTopicRowItem';
import { SubmitButton } from './SubmitButton';

interface Props {
  allTopic: AllTopicWithMsgDTO;
}

export function DeleteTopicMainView({ allTopic }: Props) {
  const router = useRouter();
  const defaultTopicId = Object.keys(allTopic)[0];
  const [selectedTopic, setSelectedTopic] = useImmer(parseInt(defaultTopicId));

  const { mutateAsync, isPending } = useDeleteTopic();

  function deleteTopicHandler() {
    mutateAsync({
      id: selectedTopic,
      onSuccess: () => {
        router.back();
      },
    });
  }

  return (
    <>
      <SelectTopicRowItem
        allTopic={allTopic}
        selectedTopic={selectedTopic}
        onSelectTopic={id => setSelectedTopic(id)}
      />
      <SubmitButton
        isPending={isPending}
        onClick={() => {
          deleteTopicHandler();
        }}
      />
    </>
  );
}
