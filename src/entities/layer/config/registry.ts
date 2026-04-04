import type { LayerVariant } from '@/shared/types';
import type { LayerOptionsMap, LayerSchema } from '../types/layer';

export const LAYER_REGISTRY: {
  [V in LayerVariant]: LayerSchema<LayerOptionsMap[V]>;
} = {
  input: {
    name: 'Входной слой (Input)',
    description: 'Точка входа данных',
    fields: {
      label: {
        type: 'readonly',
        label: 'Тип данных',
        defaultValue: 'Изображение 28x28',
      },
    },
  },
  output: {
    name: 'Выходной слой (Output)',
    description: 'Итоговый результат',
    fields: {
      label: {
        type: 'readonly',
        label: 'Ожидаемый вывод',
        defaultValue: '10 классов',
      },
    },
  },
  dense: {
    name: 'Плотный слой (Dense)',
    description: 'Базовый нейронный слой',
    fields: {
      neurons: {
        type: 'number',
        label: 'Нейроны (Units)',
        min: 1,
        max: 512,
        step: 1,
        defaultValue: 32,
      },
      activationFunction: {
        type: 'select',
        label: 'Функция активации',
        defaultValue: 'relu',
        options: [
          { label: 'ReLU', value: 'relu' },
          { label: 'Tanh', value: 'tanh' },
          { label: 'Sigmoid', value: 'sigmoid' },
        ],
      },
    },
  },
  conv: {
    name: 'Сверточный слой (Conv2D)',
    description: 'Извлечение признаков из изображений',
    fields: {
      filters: {
        type: 'number',
        label: 'Фильтры',
        min: 8,
        max: 128,
        step: 8,
        defaultValue: 16,
      },
      kernelSize: {
        type: 'number',
        label: 'Размер ядра',
        min: 1,
        max: 7,
        step: 2,
        defaultValue: 3,
      },
    },
  },
  conv3d: {
    name: 'Сверточный слой 3D (Conv3D)',
    description: 'Извлечение объемных признаков (видео, 3D-модели)',
    fields: {
      filters: {
        type: 'number',
        label: 'Фильтры',
        min: 8,
        max: 128,
        step: 8,
        defaultValue: 16,
      },
      kernelSize: {
        type: 'number',
        label: 'Размер ядра',
        min: 1,
        max: 7,
        step: 2,
        defaultValue: 3,
      },
    },
  },
  dropout: {
    name: 'Слой забывания (Dropout)',
    description: 'Предотвращает переобучение',
    fields: {
      percent: {
        type: 'number',
        label: 'Доля отключения',
        min: 0.1,
        max: 0.9,
        step: 0.1,
        defaultValue: 0.2,
      },
    },
  },
  pool: {
    name: 'Слой сжатия (Pool)',
    description: 'Уменьшает размерность',
    fields: {
      label: {
        type: 'readonly',
        label: 'Размер',
        defaultValue: '2x2',
      },
    },
  },
  flatten: {
    name: 'Выпрямитель (Flatten)',
    description: 'Переводит матрицу в вектор',
    fields: {},
  },
  'batch-norm': {
    name: 'Нормализация (Batch Norm)',
    description: 'Ускоряет обучение',
    fields: {},
  },
};
