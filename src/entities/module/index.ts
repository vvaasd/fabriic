export type { Module, ModuleProgress } from './types';

export { MODULES } from './config';

export {
  useModulesProgressQuery,
  useUpsertPracticeMutation,
  useUpsertTestMutation,
  getModuleNeighbors,
  type UpsertPracticeRequest,
  type UpsertTestRequest,
} from './api';

export { ModuleCard } from './ui';
