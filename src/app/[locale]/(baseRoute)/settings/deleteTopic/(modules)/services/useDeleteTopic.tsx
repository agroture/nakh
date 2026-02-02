import type { deleteTopicBodyDTO } from '@deleteTopic/generics';
import { useToast } from '@panel/context';
import { request } from '@panel/utils';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

interface MutateParams extends deleteTopicBodyDTO {
  onSuccess: () => void;
}

export function useDeleteTopic() {
  const t = useTranslations();
  const { toast } = useToast();
  const queryKey = ['allTopic'];
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteTopic'],
    mutationFn: async ({ id }: MutateParams) => {
      return await request<boolean>('/api/topic/delete', {
        method: 'POST',
        body: { id },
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
