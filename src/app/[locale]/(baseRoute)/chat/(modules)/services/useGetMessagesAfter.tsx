import type { AllMessageDTO, MessagesBeforeInfinite } from '@chat/generics';
import { request } from '@panel/utils';
import { useQuery, useQueryClient } from '@tanstack/react-query';

interface Props {
  topicId: number;
  enabled?: boolean;
}

export function useGetMessagesAfter({ topicId, enabled = true }: Props) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['messagesAfter', topicId],
    queryFn: async () => {
      const messagesBeforeData =
        queryClient.getQueryData<MessagesBeforeInfinite>([
          'messagesBefore',
          topicId,
        ]);

      if (!messagesBeforeData) return [];

      const allMessages = messagesBeforeData.pages[0].messages;
      const lastId = allMessages[allMessages.length - 1]?.id ?? 0;

      return request<AllMessageDTO>('/api/message/getAfter', {
        method: 'POST',
        body: { topicId, lastId },
      });
    },
    enabled,
    gcTime: 0,
    refetchInterval: 5000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
