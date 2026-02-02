import type { RuntimeConfig } from '@panel/types';
import { useQueryClient } from '@tanstack/react-query';

export function useConfig() {
  const queryClient = useQueryClient();

  const config = queryClient.getQueryData<RuntimeConfig>(['runtimeConfig']);

  if (!config) throw new Error('Config not loaded');

  return config;
}
