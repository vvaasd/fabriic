import { Handle, Position } from '@xyflow/react';
import { cn } from '@/shared/lib/utils';
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/shared/ui/kit';
import { LAYER_REGISTRY } from '../../config';
import { SelectField } from '../../types/layer';
import type { LayerNodeProps } from './layer-node.types';

export const LayerNode = ({ selected, data }: LayerNodeProps) => {
  const labelOnly = ['flatten', 'batch-norm'].includes(data.variant);
  const schema = LAYER_REGISTRY[data.variant];

  const fields = schema.fields as Record<
    string,
    { type: string; label: string }
  >;
  const options = data.options as Record<string, React.ReactNode>;

  return (
    <Card
      className={cn('min-w-[150px] shadow-sm', {
        'ring-foreground/50': selected,
      })}>
      <CardHeader>
        <CardTitle className="text-sm">{schema.name}</CardTitle>
      </CardHeader>

      {!labelOnly && (
        <CardContent className="flex flex-col gap-1">
          {Object.entries(fields).map(([key, fieldDef]) => {
            return (
              <Badge variant="secondary" key={key} className="text-xs">
                <span className="text-muted-foreground">{fieldDef.label}:</span>
                {fieldDef.type === 'select'
                  ? (fieldDef as SelectField<string>).options.find(
                      (option) => option.value === options[key]
                    )?.label
                  : options[key]}
              </Badge>
            );
          })}
        </CardContent>
      )}
      {data.variant !== 'input' && (
        <Handle type="target" position={Position.Left} />
      )}
      {data.variant !== 'output' && (
        <Handle type="source" position={Position.Right} />
      )}
    </Card>
  );
};
