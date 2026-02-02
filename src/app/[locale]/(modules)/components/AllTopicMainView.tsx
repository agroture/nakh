import type { AllTopicWithMsgDTO } from '@allTopic/generics';
import { Icon, NotFound } from '@panel/design';
import { useTranslations } from 'next-intl';

import { TopicItemWrapper } from './TopicItemWrapper';

interface Props {
  allTopic: AllTopicWithMsgDTO;
}

export function AllTopicMainView({ allTopic }: Props) {
  const t = useTranslations('allTopic.main');

  return (
    <div>
      {Object.values(allTopic).length == 0 ? (
        <NotFound
          icon={<Icon name="FolderSearch" className="size-12" />}
          innerText={t('notFound')}
        />
      ) : (
        <TopicItemWrapper allTopic={allTopic} />
      )}
    </div>
  );
}
