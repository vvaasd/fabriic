import type { LayerVariant } from '@/shared/types';
import type {
  LayerSchema,
  InputLayer,
  OutputLayer,
  DenseLayer,
  DropoutLayer,
  ConvLayer,
  PoolLayer,
  FlattenLayer,
  BatchNormLayer,
} from '../types/layer';

type LayerOptionsMap = {
  input: InputLayer['options'];
  output: OutputLayer['options'];
  dense: DenseLayer['options'];
  dropout: DropoutLayer['options'];
  conv: ConvLayer['options'];
  pool: PoolLayer['options'];
  flatten: FlattenLayer['options'];
  'batch-norm': BatchNormLayer['options'];
};

export const LAYER_REGISTRY: {
  [V in LayerVariant]: LayerSchema<LayerOptionsMap[V]>;
} = {
  input: {
    name: 'Входной слой (Input)',
    description: 'Точка входа данных',
    defaultOptions: { label: 'Изображение 28x28' },
    fields: {
      label: { type: 'readonly', label: 'Тип данных' },
    },
  },
  output: {
    name: 'Выходной слой (Output)',
    description: 'Итоговый результат',
    defaultOptions: { label: '10 классов' },
    fields: {
      label: { type: 'readonly', label: 'Ожидаемый вывод' },
    },
  },
  dense: {
    name: 'Плотный слой (Dense)',
    description: 'Базовый нейронный слой',
    defaultOptions: { neurons: 32, activationFunction: 'relu' },
    fields: {
      neurons: {
        type: 'number',
        label: 'Нейроны (Units)',
        min: 1,
        max: 512,
        step: 1,
      },
      activationFunction: {
        type: 'select',
        label: 'Функция активации',
        options: [
          { label: 'ReLU', value: 'relu' },
          { label: 'Sigmoid', value: 'sigmoid' },
          { label: 'Tanh', value: 'tanh' },
        ],
      },
    },
  },
  conv: {
    name: 'Сверточный слой (Conv2D)',
    description: 'Извлечение признаков из изображений',
    defaultOptions: { filters: 16, kernelSize: 3 },
    fields: {
      filters: { type: 'number', label: 'Фильтры', min: 8, max: 128, step: 8 },
      kernelSize: {
        type: 'number',
        label: 'Размер ядра',
        min: 1,
        max: 7,
        step: 2,
      },
    },
  },
  dropout: {
    name: 'Слой забывания (Dropout)',
    description: 'Предотвращает переобучение',
    defaultOptions: { percent: 0.2 },
    fields: {
      percent: {
        type: 'number',
        label: 'Доля отключения',
        min: 0.1,
        max: 0.9,
        step: 0.1,
      },
    },
  },
  pool: {
    name: 'Слой сжатия (Pool)',
    description: 'Уменьшает размерность',
    defaultOptions: { label: '2x2' },
    fields: { label: { type: 'readonly', label: 'Размер' } },
  },
  flatten: {
    name: 'Выпрямитель (Flatten)',
    description: 'Переводит матрицу в вектор',
    defaultOptions: {},
    fields: {},
  },
  'batch-norm': {
    name: 'Нормализация (Batch Norm)',
    description: 'Ускоряет обучение',
    defaultOptions: {},
    fields: {},
  },
};
