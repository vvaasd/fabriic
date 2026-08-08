import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import type { ModuleProgress } from '../types';
import { MODULES_PROGRESS_QUERY_KEYS } from './const';
import type { UpsertPracticeRequest } from './requests';

export const useUpsertPracticeMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: UpsertPracticeRequest) => {
      return await apiClient<ModuleProgress>(
        API_ENDPOINTS.MODULES_PROGRESS.UPSERT_PRACTICE,
        {
          method: 'POST',
          body: JSON.stringify(request),
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: MODULES_PROGRESS_QUERY_KEYS.progress(),
      });
    },
  });
};
