'use client';

import { ChatePageAppShell } from '@chat/components';
import { useGetMessagesAfter, useGetMessagesBefore } from '@chat/services';
import { RootShell } from '@panel/shell';
import { useSearchParams } from 'next/navigation';

import { useEffect, useRef } from 'react';

export default function ChatPageRootShell() {
  const searchParam = useSearchParams();
  const topicId = parseInt(searchParam.get('topicId')!);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    containerRef.current?.scroll({ top: containerRef.current.scrollHeight });
  }, []);

  const {
    data,
    isSuccess,
    isError,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useGetMessagesBefore({
    topicId,
  });

  const getMessagesAfter = useGetMessagesAfter({
    topicId,
    enabled: isSuccess,
  });

  const onReachTop = async () => {
    if (!hasNextPage || isFetchingNextPage) return;

    const container = containerRef.current;
    if (!container) return;

    const prevScrollHeight = container.scrollHeight;

    await fetchNextPage();

    requestAnimationFrame(() => {
      const newScrollHeight = container.scrollHeight;
      container.scrollTop = newScrollHeight - prevScrollHeight;
    });
  };

  return (
    <RootShell
      isError={isError}
      isLoading={isLoading}
      statusColor={'var(--color-sail-200)'}
    >
      {data != undefined && (
        <ChatePageAppShell
          topicId={topicId}
          containerRef={containerRef}
          allMessages={
            data?.orderedMessages.concat(getMessagesAfter.data ?? []) || []
          }
          onReachTop={onReachTop}
        />
      )}
      <div id="overlay-root"></div>
    </RootShell>
  );
}
