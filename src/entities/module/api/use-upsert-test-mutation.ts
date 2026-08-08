import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import type { ModuleProgress } from '../types';
import { MODULES_PROGRESS_QUERY_KEYS } from './const';

type UpsertTestPayload = {
  moduleId: string;
};

export const useUpsertTestMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: UpsertTestPayload) => {
      return await apiClient<ModuleProgress>(
        API_ENDPOINTS.MODULES_PROGRESS.UPSERT_TEST,
        {
          method: 'POST',
          body: JSON.stringify(payload),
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
