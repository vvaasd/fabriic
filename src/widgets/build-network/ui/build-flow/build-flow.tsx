'use client';

import { Background, Controls, Panel, ReactFlow } from '@xyflow/react';
import { useBuildNetworkStore } from '@/features/build-network';
import { LayerNode } from '@/entities/layer';
import { LayerInspector } from '../layer-inspector';

const nodeTypes = {
  layer: LayerNode,
};

export const BuildFlow = () => {
  const nodes = useBuildNetworkStore((s) => s.nodes);
  const edges = useBuildNetworkStore((s) => s.edges);
  const onNodesChange = useBuildNetworkStore((s) => s.onNodesChange);
  const onEdgesChange = useBuildNetworkStore((s) => s.onEdgesChange);
  const onConnect = useBuildNetworkStore((s) => s.onConnect);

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
      <Panel position="bottom-center" className="pr-80!"></Panel>
      <Background />
      <Controls />
    </ReactFlow>
  );
};
