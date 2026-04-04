'use client';

import { Background, Controls, Panel, ReactFlow } from '@xyflow/react';
import { useBuildNetworkStore } from '@/features/build-network';
import { LayerNode } from '@/entities/layer';
import { Button } from '@/shared/ui/kit';
import { LayerInspector } from '../layer-inspector';
import { TrainButton } from '../train-button';

const nodeTypes = {
  layer: LayerNode,
};

export const BuildFlow = () => {
  const nodes = useBuildNetworkStore((s) => s.nodes);
  const edges = useBuildNetworkStore((s) => s.edges);
  const onNodesChange = useBuildNetworkStore((s) => s.onNodesChange);
  const onEdgesChange = useBuildNetworkStore((s) => s.onEdgesChange);
  const onConnect = useBuildNetworkStore((s) => s.onConnect);
  const setIsDrawerOpen = useBuildNetworkStore((s) => s.setIsDrawerOpen);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
      fitView
      deleteKeyCode={['Delete', 'Backspace']}>
      <LayerInspector />
      <Panel position="top-center" className="mt-2! pr-80!">
        <TrainButton />
      </Panel>
      <Panel position="bottom-center" className="pr-80!">
        <Button
          variant="outline"
          size="lg"
          className="rounded-t-full rounded-b-none px-25"
          onClick={() => setIsDrawerOpen(true)}>
          <div className="bg-foreground/15 h-1.5 w-12 rounded-full"></div>
        </Button>
      </Panel>
      <Background />
      <Controls />
    </ReactFlow>
  );
};
