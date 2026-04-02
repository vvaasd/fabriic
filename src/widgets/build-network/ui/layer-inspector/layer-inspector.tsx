import { Panel } from '@xyflow/react';
import {
  useBuildNetworkStore,
  LayerInspectorNode,
} from '@/features/build-network';
import { LayerVariant } from '@/shared/types';
import { Separator } from '@/shared/ui/kit';

export const LayerInspector = () => {
  const selectedNodes = useBuildNetworkStore((s) => s.selectedNodes);

  if (selectedNodes.length === 0) {
    return null;
  }

  return (
    <Panel
      position="top-right"
      className="bg-background border-border flex h-full w-80 flex-col overflow-hidden border border-l shadow-2xl">
      <div className="bg-muted/20 px-5 py-5">
        <h2 className="text-foreground font-semibold tracking-wide uppercase">
          Редактор слоев
        </h2>
        <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
          Настройка параметров выбранных узлов
        </p>
      </div>

      <Separator />

      <div className="flex-1 overflow-y-auto">
        {selectedNodes.map((selectedNode, index) => {
          const { variant, options } = selectedNode.data;

          return (
            <LayerInspectorNode
              key={selectedNode.id}
              nodeId={selectedNode.id}
              variant={variant as LayerVariant}
              options={options as Record<string, unknown>}
              isFirst={index === 0}
            />
          );
        })}
      </div>
    </Panel>
  );
};
