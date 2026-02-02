import type { AllTopicWithMsgDTO } from '@allTopic/generics';
import type { AllMessageDTO } from '@chat/generics';
import { AppShell } from '@panel/shell';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { useEffect, type RefObject } from 'react';

import { ChatPageMainView } from './ChatPageMainView';
import { NavIcons } from './NavIcons';

interface Props {
  topicId: number;
  allMessages: AllMessageDTO;
  containerRef: RefObject<HTMLDivElement | null>;
  onReachTop: () => void;
}

export function ChatePageAppShell({
  topicId,
  allMessages,
  containerRef,
  onReachTop,
}: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    containerRef.current?.scroll({ top: containerRef.current.scrollHeight });
  }, []);

  const allTopicData = queryClient.getQueryData<AllTopicWithMsgDTO>([
    'allTopic',
  ]);

  if (allTopicData == undefined) {
    router.back();
    return;
  }

  return (
    <AppShell
      ref={containerRef}
      className="overflow-y-scroll pb-44"
      navTitle={
        <h1 className="text-base">{allTopicData[String(topicId)].name}</h1>
      }
      navIcon={<NavIcons />}
    >
      <ChatPageMainView
        allMessages={allMessages}
        containerRef={containerRef}
        onReachTop={onReachTop}
      />
    </AppShell>
  );
}
