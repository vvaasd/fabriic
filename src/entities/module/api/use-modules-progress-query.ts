import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import type { ModuleProgress } from '../types';
import { MODULES_PROGRESS_QUERY_KEYS } from './const';

export const useModulesProgressQuery = () => {
  return useQuery({
    queryKey: MODULES_PROGRESS_QUERY_KEYS.progress(),
    queryFn: async () => {
      const response = await apiClient<ModuleProgress[]>(
        API_ENDPOINTS.MODULES_PROGRESS.ALL,
        {
          method: 'GET',
        }
      );
      return response;
    },
    staleTime: Infinity,
  });
};
