import type {
  AllMessageDTO,
  MessageItemDTO,
  MessagesBeforeInfinite,
} from '@chat/generics';
import { useToast } from '@panel/context';
import type { UserDetail } from '@settings/generics';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';

interface Props {
  onSuccess: () => void;
}

interface SendMessageInput {
  id?: number;
  topicId: number;
  content: string;
  replyId: number | null;
  timestamp?: number;
  files: File[];
}

async function sendMessage(data: SendMessageInput & { sender: string }) {
  const form = new FormData();

  if (data.id !== undefined) form.append('id', String(data.id));
  if (data.timestamp !== undefined)
    form.append('timestamp', String(data.timestamp));

  form.append('sender', data.sender);
  form.append('topicId', String(data.topicId));
  form.append('content', data.content);
  if (data.replyId !== null) form.append('replyId', String(data.replyId));

  data.files.forEach(file => form.append('files', file));

  const res = await fetch(`/api/message/${data.id ? 'edit' : 'send'}`, {
    method: 'POST',
    body: form,
  });

  if (!res.ok) throw new Error('Failed to send message');

  return res.json();
}

export function useSendMessages({ onSuccess }: Props) {
  const searchParams = useSearchParams();
  const topicId = parseInt(searchParams.get('topicId')!);
  const t = useTranslations();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const afterKey = ['messagesAfter', topicId];
  const beforeKey = ['messagesBefore', topicId];
  const userDetailData = queryClient.getQueryData<UserDetail>(['userDetail'])!;

  return useMutation({
    mutationKey: ['sendMessage'],
    mutationFn: (newMessage: SendMessageInput) =>
      sendMessage({ ...newMessage, sender: userDetailData.name }),

    onMutate: async newMessage => {
      await Promise.all([
        queryClient.cancelQueries({ queryKey: afterKey }),
        queryClient.cancelQueries({ queryKey: beforeKey }),
      ]);

      const optimisticMessage: MessageItemDTO = {
        ...newMessage,
        direction: 'rtl',
        sender: userDetailData.name,
        timestamp: newMessage.timestamp ?? Date.now(),
        id: newMessage.id ?? Date.now() * -1,
        attachments: [],
      };

      // If editing, check both after and before caches
      if (newMessage.id) {
        const afterData = queryClient.getQueryData<AllMessageDTO>(afterKey);

        if (afterData?.some(m => m.id === newMessage.id)) {
          const previousAfter = afterData;
          queryClient.setQueryData<AllMessageDTO>(afterKey, old =>
            old?.map(msg =>
              msg.id === newMessage.id ? optimisticMessage : msg,
            ),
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
                    messages: page.messages.map(msg =>
                      msg.id === newMessage.id ? optimisticMessage : msg,
                    ),
                  })),
                }
              : old,
          );
          return { source: 'before' as const, previousBefore };
        }

        return {};
      }

      // New message: append to after cache
      const previousAfter = queryClient.getQueryData<AllMessageDTO>(afterKey);
      queryClient.setQueryData<AllMessageDTO>(afterKey, old => {
        if (!old) return [optimisticMessage];
        return [...old, optimisticMessage];
      });

      return { source: 'after' as const, previousAfter };
    },

    onError: (_, __, context) => {
      toast.error(t('common.interpretedCommandResponse.notSend'));

      if (context?.source === 'after' && context.previousAfter) {
        queryClient.setQueryData(afterKey, context.previousAfter);
      } else if (context?.source === 'before' && context.previousBefore) {
        queryClient.setQueryData(beforeKey, context.previousBefore);
      }
    },

    onSuccess,

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: afterKey });
      queryClient.invalidateQueries({ queryKey: ['allTopic'] });
    },
  });
}
