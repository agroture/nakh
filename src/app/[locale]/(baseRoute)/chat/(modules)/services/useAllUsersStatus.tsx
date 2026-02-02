import type { AllUsersStatus } from '@chat/generics';
import { request } from '@panel/utils';
import { useQuery } from '@tanstack/react-query';

export function useAllUsersStatus() {
  return useQuery({
    queryKey: ['allUsersStatus'],
    queryFn: () =>
      request<AllUsersStatus>('/api/user/getAll', { method: 'POST' }),
    refetchInterval: 120000,
  });
}
