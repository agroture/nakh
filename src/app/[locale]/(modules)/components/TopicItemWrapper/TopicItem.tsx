import type { AllTopicWithMsgDTO } from '@allTopic/generics';
import { GradientCard } from '@panel/design';

import type { MouseEventHandler } from 'react';

import { TopicHeader } from './TopicHeader';
import { TopicLastMessage } from './TopicLastMessage';

interface Props {
  topicDetail: AllTopicWithMsgDTO[string];
  topicId: string;
  onClick: MouseEventHandler;
}

export function TopicItem({ topicDetail, topicId, onClick }: Props) {
  return (
    <div
      data-id={topicId}
      className="group flex w-full cursor-pointer items-center gap-2 overflow-hidden ps-3 pe-3"
      onClick={onClick}
    >
      <GradientCard className="size-11 rounded-full">
        {topicDetail.name.slice(0, 1)}
      </GradientCard>

      <div className="flex w-full flex-col border-b py-3 dark:border-slate-600">
        <TopicHeader
          topicName={topicDetail.name}
          lastMassageTimestamp={topicDetail.timestamp}
        />
        <TopicLastMessage
          content={topicDetail.content}
          sender={topicDetail.sender}
        />
      </div>
    </div>
  );
}
