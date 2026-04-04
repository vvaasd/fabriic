import type { LayerVariant, MlActivationFunction } from '@/shared/types';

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
    activationFunction: MlActivationFunction;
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
export type Conv3DLayer = Layered<
  'conv3d',
  {
    filters: number;
    kernelSize: number;
  }
>;
export type PoolLayer = Layered<'pool', Record<string, never>>;
export type FlattenLayer = Layered<'flatten', Record<string, never>>;
export type BatchNormLayer = Layered<'batch-norm', Record<string, never>>;

export type LayerOptionsMap = {
  input: InputLayer['options'];
  output: OutputLayer['options'];
  dense: DenseLayer['options'];
  dropout: DropoutLayer['options'];
  conv: ConvLayer['options'];
  conv3d: Conv3DLayer['options'];
  pool: PoolLayer['options'];
  flatten: FlattenLayer['options'];
  'batch-norm': BatchNormLayer['options'];
};

export type FieldType = 'number' | 'select' | 'readonly';

export type BaseField<T> = {
  label: string;
  description?: string;
  defaultValue: T;
};

export type NumberField = BaseField<number> & {
  type: 'number';
  min: number;
  max: number;
  step: number;
};

export type SelectField<T extends string> = BaseField<T> & {
  type: 'select';
  options: { label: string; value: T }[];
};

export type ReadonlyField = BaseField<string> & {
  type: 'readonly';
};

export type UIField<T> = [T] extends [number]
  ? NumberField
  : [T] extends [string]
    ? SelectField<T> | ReadonlyField
    : never;

export type LayerSchema<O> = {
  name: string;
  description: string;
  fields: {
    [K in keyof O]: UIField<O[K]>;
  };
};
