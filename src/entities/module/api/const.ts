export const MODULES_PROGRESS_QUERY_KEYS = {
  all: ['modules-progress'] as const,
  progress: () => [...MODULES_PROGRESS_QUERY_KEYS.all, 'progress'] as const,
};
