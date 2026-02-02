import type { AllTopicWithMsgDTO } from '@allTopic/generics';
import { useRouter } from 'next/navigation';

import type { MouseEvent } from 'react';

import { TopicItem } from './TopicItem';

interface Props {
  allTopic: AllTopicWithMsgDTO;
}

export function TopicItemWrapper({ allTopic }: Props) {
  const router = useRouter();

  function redirectTopicHandler(e: MouseEvent<HTMLDivElement>) {
    const topicId = e.currentTarget.getAttribute('data-id');
    if (topicId == undefined) return;
    router.push(`/chat?topicId=${topicId}`);
  }

  return (
    <ul className="flex flex-col items-start">
      {Object.entries(allTopic).map(([topicId, topicDetail]) => {
        return (
          <TopicItem
            key={topicId}
            topicId={topicId}
            topicDetail={topicDetail}
            onClick={redirectTopicHandler}
          />
        );
      })}
    </ul>
  );
}
