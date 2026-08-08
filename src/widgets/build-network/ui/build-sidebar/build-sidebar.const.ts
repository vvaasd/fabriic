import type { LayerVariant } from '@/shared/types';

type LayerGroup = {
  label: string;
  layers: LayerVariant[];
};

export const LAYER_GROUPS: LayerGroup[] = [
  {
    label: 'Базовые слои',
    layers: ['dense', 'dropout', 'batch-norm'],
  },
  {
    label: 'Слои компьютерного зрения',
    layers: ['conv', 'pool', 'flatten'],
  },
];
