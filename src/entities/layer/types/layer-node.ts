import type { Node } from '@xyflow/react';
import type { LayerVariant } from '@/shared/types';
import type {
  Layered,
  InputLayer,
  OutputLayer,
  DenseLayer,
  DropoutLayer,
  ConvLayer,
  PoolLayer,
  FlattenLayer,
  BatchNormLayer,
  LayerOptionsMap,
} from './layer';

type LayeredNode<
  O extends Layered<LayerVariant, LayerOptionsMap[LayerVariant]>,
> = Node<O, 'layer'>;

export type InputLayerNode = LayeredNode<InputLayer>;
export type OutputLayerNode = LayeredNode<OutputLayer>;
export type DenseLayerNode = LayeredNode<DenseLayer>;
export type DropoutLayerNode = LayeredNode<DropoutLayer>;
export type ConvLayerNode = LayeredNode<ConvLayer>;
export type Conv3DLayerNode = LayeredNode<ConvLayer>;
export type PoolLayerNode = LayeredNode<PoolLayer>;
export type FlattenLayerNode = LayeredNode<FlattenLayer>;
export type BatchNormLayerNode = LayeredNode<BatchNormLayer>;

export type LayerNodeType =
  | InputLayerNode
  | OutputLayerNode
  | ConvLayerNode
  | Conv3DLayerNode
  | PoolLayerNode
  | BatchNormLayerNode
  | DenseLayerNode
  | DropoutLayerNode
  | FlattenLayerNode;
