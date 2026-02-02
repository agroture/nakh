import type { AllTopicRequestDTO } from '@deleteTopic/generics';
import { useDeleteTopic } from '@deleteTopic/services';
import { Card } from '@panel/ui';
import { useRouter } from 'next/navigation';
import { useImmer } from 'use-immer';

import { SelectTopicRowItem } from './SelectTopicRowItem';
import { SubmitButton } from './SubmitButton';

interface Props {
  allTopics: AllTopicRequestDTO;
}

export function DeleteTopicMainView({ allTopics }: Props) {
  const router = useRouter();
  const defaultTopicId = Object.keys(allTopics)[0];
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
    <Card className="flex w-full flex-col p-5">
      <SelectTopicRowItem
        allTopics={allTopics}
        selectedTopic={selectedTopic}
        onSelectTopic={id => setSelectedTopic(id)}
      />
      <SubmitButton
        isPending={isPending}
        onClick={() => {
          deleteTopicHandler();
        }}
      />
    </Card>
  );
}
