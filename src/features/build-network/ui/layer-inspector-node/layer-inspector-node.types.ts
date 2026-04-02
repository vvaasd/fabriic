import type { UIField } from '@/entities/layer';
import type { LayerVariant } from '@/shared/types';

export type InspectorField = UIField<number | string>;

export type LayerInspectorProps = {
  nodeId: string;
  variant: LayerVariant;
  options: Record<string, unknown>;
  isFirst: boolean;
};
