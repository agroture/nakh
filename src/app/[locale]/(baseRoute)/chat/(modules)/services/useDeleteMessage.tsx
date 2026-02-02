import type { AllMessageDTO, MessagesBeforeInfinite } from '@chat/generics';
import { useToast } from '@panel/context';
import { request } from '@panel/utils';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';

export function useDeleteMessage() {
  const searchParams = useSearchParams();
  const topicId = Number(searchParams.get('topicId'));
  const t = useTranslations();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const beforeKey = ['messagesBefore', topicId];
  const afterKey = ['messagesAfter', topicId];

  return useMutation({
    mutationKey: ['deleteMessage', topicId],

    mutationFn: (messageId: number) =>
      request('/api/message/delete', {
        method: 'POST',
        body: { id: messageId },
      }),

    onMutate: async messageId => {
      await Promise.all([
        queryClient.cancelQueries({ queryKey: beforeKey }),
        queryClient.cancelQueries({ queryKey: afterKey }),
      ]);

      const afterData = queryClient.getQueryData<AllMessageDTO>(afterKey);

      if (afterData?.some(m => m.id === messageId)) {
        const previousAfter = afterData;
        queryClient.setQueryData<AllMessageDTO>(afterKey, old =>
          old?.filter(m => m.id !== messageId),
        );
        return { source: 'after' as const, previousAfter };
      }

      const beforeData =
        queryClient.getQueryData<MessagesBeforeInfinite>(beforeKey);

      if (beforeData) {
        const previousBefore = beforeData;
        queryClient.setQueryData<MessagesBeforeInfinite>(beforeKey, old =>
          old
            ? {
                ...old,
                pages: old.pages.map(page => ({
                  ...page,
                  messages: page.messages.filter(m => m.id !== messageId),
                })),
              }
            : old,
        );
        return { source: 'before' as const, previousBefore };
      }

      return {};
    },

    onError: (_, __, context) => {
      toast.error(t('common.interpretedCommandResponse.notSend'));

      if (context?.source === 'after' && context.previousAfter) {
        queryClient.setQueryData(afterKey, context.previousAfter);
      } else if (context?.source === 'before' && context.previousBefore) {
        queryClient.setQueryData(beforeKey, context.previousBefore);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: afterKey });
    },
  });
}
