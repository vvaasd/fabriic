import type { LayerVariant } from '@/shared/types';

export type Layered<V extends LayerVariant, O> = {
  variant: V;
  options: O;
};

export type InputLayer = Layered<'input', { label: string }>;
export type OutputLayer = Layered<'output', { label: string }>;
export type DenseLayer = Layered<
  'dense',
  {
    neurons: number;
    activationFunction: string;
  }
>;
export type DropoutLayer = Layered<
  'dropout',
  {
    percent: number;
  }
>;
export type ConvLayer = Layered<
  'conv',
  {
    filters: number;
    kernelSize: number;
  }
>;
export type PoolLayer = Layered<'pool', object>;
export type FlattenLayer = Layered<'flatten', object>;
export type BatchNormLayer = Layered<'batch-norm', object>;

export type FieldType = 'number' | 'select' | 'readonly';

export type BaseField = {
  label: string;
  description?: string;
};

export type NumberField = BaseField & {
  type: 'number';
  min: number;
  max: number;
  step: number;
};

export type SelectField<T extends string> = BaseField & {
  type: 'select';
  options: { label: string; value: T }[];
};

export type ReadonlyField = BaseField & {
  type: 'readonly';
};

export type UIField<T> = T extends number
  ? NumberField
  : T extends string
    ? SelectField<T> | ReadonlyField
    : never;

export type LayerSchema<O> = {
  name: string;
  description: string;
  defaultOptions: O;
  fields: {
    [K in keyof O]: UIField<O[K]>;
  };
};
