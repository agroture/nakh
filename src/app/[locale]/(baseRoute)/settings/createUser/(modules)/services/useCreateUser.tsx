import type { CreateUserDTO } from '@createUser/generics';
import { useToast } from '@panel/context';
import { request } from '@panel/utils';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

interface MutateParams extends CreateUserDTO {
  onSuccess: () => void;
}

export function useCreateUser() {
  const t = useTranslations();
  const { toast } = useToast();
  const queryKey = ['allMessages', 'userDetail'];
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createUser'],
    mutationFn: async ({ name, authKey }: MutateParams) => {
      return await request<boolean>('/api/user/create', {
        method: 'POST',
        body: { name, authKey },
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
