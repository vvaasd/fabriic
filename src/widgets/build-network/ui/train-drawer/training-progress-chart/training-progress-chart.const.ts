import type { ChartConfig } from '@/shared/ui/kit';

export const ACCURACY_COLOR = '#3b82f6';
export const VAL_ACCURACY_COLOR = '#10b981';
export const EXPECTED_COLOR = '#10b981';

export const CHART_CONFIG: ChartConfig = {
  accuracy: {
    label: 'Точность на обучении',
    color: ACCURACY_COLOR,
  },
  validationAccuracy: {
    label: 'Точность на валидации',
    color: VAL_ACCURACY_COLOR,
  },
} satisfies ChartConfig;
