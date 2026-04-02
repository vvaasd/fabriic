import { LAYER_REGISTRY } from '@/entities/layer';
import {
  Separator,
  Slider,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/kit';
import { useBuildNetworkStore } from '../../model';
import type {
  LayerInspectorProps,
  InspectorField,
} from './layer-inspector-node.types';

export const LayerInspectorNode = ({
  nodeId,
  variant,
  options,
  isFirst,
}: LayerInspectorProps) => {
  const updateNodeOption = useBuildNetworkStore((s) => s.updateNodeOption);
  const schema = LAYER_REGISTRY[variant];

  if (!schema) return null;

  const fieldEnries = Object.entries(schema.fields);

  return (
    <div className="flex flex-col">
      {!isFirst && <Separator className="bg-border/60" />}

      <div className="mb-2 flex flex-col gap-6 p-5">
        <div className="space-y-1.5">
          <h4 className="text-foreground text-sm font-semibold tracking-tight">
            {schema.name}
          </h4>
          <p className="text-muted-foreground text-xs leading-relaxed">
            {schema.description}
          </p>
          <div>
            <span className="bg-muted text-muted-foreground inline-flex items-center rounded px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase">
              ID: {nodeId}
            </span>
          </div>
        </div>

        {fieldEnries.length !== 0 && (
          <div className="flex flex-col gap-6">
            {(fieldEnries as [string, InspectorField][]).map(([key, field]) => {
              const value =
                options[key] ??
                (schema.defaultOptions as Record<string, unknown>)?.[key];

              if (field.type === 'number') {
                const numValue = Number(value);
                return (
                  <div key={key} className="group flex flex-col space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-secondary-foreground text-sm font-medium">
                        {field.label}
                      </Label>
                      <span className="text-muted-foreground w-12 text-right text-sm font-medium">
                        {numValue}
                      </span>
                    </div>
                    <Slider
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      defaultValue={[numValue]}
                      value={[numValue]}
                      onValueChange={(values) =>
                        updateNodeOption(nodeId, key, values[0])
                      }
                      className="w-full cursor-pointer transition-all duration-200"
                    />
                  </div>
                );
              }

              if (field.type === 'select') {
                return (
                  <div key={key} className="flex flex-col space-y-2">
                    <Label className="text-secondary-foreground text-sm font-medium">
                      {field.label}
                    </Label>
                    <Select
                      value={String(value)}
                      onValueChange={(val) =>
                        updateNodeOption(nodeId, key, val)
                      }>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Выберите значение" />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map(
                          (opt: { label: string; value: string }) => (
                            <SelectItem
                              key={opt.value}
                              value={String(opt.value)}>
                              {opt.label}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                );
              }

              return (
                <div key={key} className="flex flex-col space-y-1.5">
                  <Label className="text-secondary-foreground text-sm font-medium">
                    {field.label}
                  </Label>
                  <p className="text-foreground/80 text-sm">{String(value)}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
