import type { AllTopicWithMsgDTO } from '@LocaleRoute/generics';
import { request } from '@panel/utils';
import { useQuery } from '@tanstack/react-query';

export function useGetAllTopic() {
  return useQuery({
    queryKey: ['allTopic'],
    queryFn: async () => {
      return await request<AllTopicWithMsgDTO>('/api/topic/getAllWithMsg', {
        method: 'POST',
      });
    },
    refetchOnWindowFocus: 'always',
    refetchOnMount: 'always',
    notifyOnChangeProps: 'all',
  });
}
