import type { AllTopicRequestDTO } from '@deleteTopic/generics';
import { RadioGroup } from '@panel/ui';
import { getLanguageDirection } from '@panel/utils';
import { useLocale } from 'next-intl';

import { TopicRadioItem } from './TopicRadioItem';

interface Props {
  selectedTopic: number;
  allTopic: AllTopicRequestDTO;
  onChange: (value: number) => void;
}

export function TopicRadioGroup({ allTopic, selectedTopic, onChange }: Props) {
  const locale = useLocale();
  const allTopicList = Object.entries(allTopic);

  return (
    <RadioGroup
      defaultChecked={true}
      value={String(selectedTopic)}
      dir={getLanguageDirection(locale)}
      data-even={allTopicList.length % 2 !== 0}
      className="group xs:grid-cols-2 mt-0 grid w-full pb-6"
      onValueChange={value => onChange(Number(value))}
    >
      {Object.entries(allTopic).map(([topicId, { name }]) => {
        return (
          <TopicRadioItem
            key={topicId}
            name={name}
            id={topicId}
            checked={topicId === String(selectedTopic)}
          />
        );
      })}
    </RadioGroup>
  );
}
