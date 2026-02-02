import type { CreatTopicDTO } from '@createTopic/generics';
import { useToast } from '@panel/context';
import { request } from '@panel/utils';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

interface MutateParams extends CreatTopicDTO {
  onSuccess: () => void;
}

export function useCreateTopic() {
  const t = useTranslations();
  const { toast } = useToast();
  const queryKey = ['allTopics'];
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createTopic'],
    mutationFn: async ({ name }: MutateParams) => {
      return await request<boolean>('/api/topic/create', {
        method: 'POST',
        body: { name },
      });
    },

    onError: () => {
      toast.error(t('common.interpretedCommandResponse.notSend'));
    },

    onSuccess: (result, { onSuccess }) => {
      if (result) {
        toast.success(t('common.interpretedCommandResponse.successful'));
        onSuccess();
      } else {
        toast.error(t('common.interpretedCommandResponse.notExecuted'));
      }
    },

    onSettled: () => {
      // Refetch to ensure consistency
      queryClient.invalidateQueries({ queryKey });
    },
  });
}
