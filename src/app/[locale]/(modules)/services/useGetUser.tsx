import { request } from '@panel/utils';
import type { UserDetail } from '@settings/generics';
import { useQuery } from '@tanstack/react-query';

export function useGetUser() {
  return useQuery({
    queryKey: ['userDetail'],
    queryFn: async () => {
      return await request<UserDetail>('/api/user/get', {
        method: 'POST',
      });
    },
    notifyOnChangeProps: 'all',
  });
}
