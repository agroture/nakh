import type { AllMessageDTO } from '@chat/generics';
import { request } from '@panel/utils';
import { useInfiniteQuery } from '@tanstack/react-query';

interface Props {
  topicId: number;
  limit?: number;
}

type InfiniteMessageBeforeData = {
  messages: AllMessageDTO;
  prevId: number;
};

export function useGetMessagesBefore({ topicId, limit = 30 }: Props) {
  return useInfiniteQuery({
    queryKey: ['messagesBefore', topicId],
    initialPageParam: Infinity,
    queryFn: ({ pageParam }) =>
      request<InfiniteMessageBeforeData>('/api/message/getBefore', {
        method: 'POST',
        body: { topicId, beforeId: pageParam, limit },
      }),
    getNextPageParam: lastPage =>
      lastPage.messages.length === 0 ? undefined : lastPage.prevId,
    select: data => ({
      orderedMessages: data.pages
        .slice()
        .reverse()
        .flatMap(p => p.messages),
    }),
    gcTime: 0,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
