import type {
  AllTopicRequestDTO,
  OnSelectTopicCB,
} from '@deleteTopic/generics';
import { useRouter } from '@i18n/navigation';
import { DrawerRowItem } from '@panel/design';
import { useTranslations } from 'next-intl';

import { DrawerTrigger } from './DrawerTrigger';
import { TopicRadioGroup } from './TopicRadioGroup';

interface Props {
  selectedTopic: number;
  allTopics: AllTopicRequestDTO;
  onSelectTopic: OnSelectTopicCB;
}

export function SelectTopicRowItem({
  allTopics,
  selectedTopic,
  onSelectTopic,
}: Props) {
  const router = useRouter();
  const t = useTranslations('deleteTopic.main');

  function handleTopicSelect(value: number) {
    router.back();
    onSelectTopic(value);
  }

  return (
    <DrawerRowItem
      rowItemProps={{
        head: {
          title: t('selectTopic.title'),
        },
        classNames: {
          head: 'border-s-2 border-brand-500 ps-2',
          main: 'py-0',
        },
      }}
      drawerProps={{
        drawerQuery: { key: 'isParameterDrawerOpen' },
        title: t('selectTopic.drawerTitle'),
        trigger: (
          <DrawerTrigger selectedTopic={allTopics[selectedTopic].name} />
        ),
      }}
    >
      <TopicRadioGroup
        allTopic={allTopics}
        selectedTopic={selectedTopic}
        onChange={handleTopicSelect}
      />
    </DrawerRowItem>
  );
}
