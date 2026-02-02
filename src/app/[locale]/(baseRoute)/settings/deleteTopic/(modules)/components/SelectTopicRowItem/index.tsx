import type { AllTopicWithMsgDTO } from '@allTopic/generics';
import type { OnSelectTopicCB } from '@deleteTopic/generics';
import { useRouter } from '@i18n/navigation';
import { DrawerRowItem } from '@panel/design';
import { useTranslations } from 'next-intl';

import { DrawerTrigger } from './DrawerTrigger';
import { TopicRadioGroup } from './TopicRadioGroup';

interface Props {
  selectedTopic: number;
  allTopic: AllTopicWithMsgDTO;
  onSelectTopic: OnSelectTopicCB;
}

export function SelectTopicRowItem({
  allTopic,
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
          main: 'py-0 pt-4 px-2',
        },
      }}
      drawerProps={{
        drawerQuery: { key: 'isParameterDrawerOpen' },
        title: t('selectTopic.drawerTitle'),
        trigger: <DrawerTrigger selectedTopic={allTopic[selectedTopic].name} />,
      }}
    >
      <TopicRadioGroup
        allTopic={allTopic}
        selectedTopic={selectedTopic}
        onChange={handleTopicSelect}
      />
    </DrawerRowItem>
  );
}
