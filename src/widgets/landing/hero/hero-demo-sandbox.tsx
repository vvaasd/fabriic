'use client';

import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Panel,
  ReactFlow,
} from '@xyflow/react';
import type {
  Edge,
  OnConnect,
  OnEdgesChange,
  OnNodesChange,
} from '@xyflow/react';
import { Plus } from 'lucide-react';
import { useCallback, useState } from 'react';
import { LayerNode } from '@/entities/layer';
import { LAYER_REGISTRY } from '@/entities/layer';
import type { LayerNodeType } from '@/entities/layer';
import { LayerVariant } from '@/shared/types';
import { Button } from '@/shared/ui/kit';

const nodeTypes = {
  layer: LayerNode,
};

const DEMO_LAYER_VARIANTS: LayerVariant[] = [
  'dense',
  'dropout',
  'conv',
  'pool',
  'flatten',
  'batch-norm',
];

const initialNodes: LayerNodeType[] = [
  {
    id: 'input',
    position: { x: 45, y: 256 },
    type: 'layer',
    deletable: false,
    data: { variant: 'input', options: { label: 'Изображение 28x28' } },
  },
  {
    id: 'dense-1',
    position: { x: 177, y: 97 },
    type: 'layer',
    data: {
      variant: 'dense',
      options: { neurons: 128, activationFunction: 'relu' },
    },
  },
  {
    id: 'output',
    position: { x: 293, y: -30 },
    type: 'layer',
    deletable: false,
    data: { variant: 'output', options: { label: '10 классов' } },
  },
];

const initialEdges: Edge[] = [
  { id: 'e-input-dense', source: 'input', target: 'dense-1', animated: true },
  {
    id: 'e-dense-output',
    source: 'dense-1',
    target: 'output',
    animated: true,
  },
];

export const HeroDemoSandbox = () => {
  const [nodes, setNodes] = useState<LayerNodeType[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const [idCounters, setIdCounters] = useState<Record<string, number>>({});

  const onNodesChange: OnNodesChange<LayerNodeType> = useCallback(
    (changes) =>
      setNodes((nds) => applyNodeChanges(changes, nds) as LayerNodeType[]),
    []
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect: OnConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    []
  );

  const addRandomLayer = useCallback(() => {
    const variant =
      DEMO_LAYER_VARIANTS[
        Math.floor(Math.random() * DEMO_LAYER_VARIANTS.length)
      ];
    const schema = LAYER_REGISTRY[variant];

    const options: Record<string, unknown> = {};
    for (const key in schema.fields) {
      options[key] = (
        schema.fields as Record<string, { defaultValue: unknown }>
      )[key].defaultValue;
    }

    const newCounter = (idCounters[variant] ?? 0) + 1;
    setIdCounters((prev) => ({ ...prev, [variant]: newCounter }));

    const newNode: LayerNodeType = {
      id: `${variant}-demo-${newCounter}`,
      position: {
        x: 100 + Math.random() * 300,
        y: -60 + Math.random() * 120,
      },
      type: 'layer',
      data: { variant, options } as LayerNodeType['data'],
    } as LayerNodeType;

    setNodes((nds) => [...nds, newNode]);
  }, [idCounters]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <ReactFlow
        zoomOnScroll={false}
        minZoom={1}
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.4 }}
        deleteKeyCode={['Delete', 'Backspace']}
        proOptions={{ hideAttribution: true }}>
        <Panel position="bottom-center">
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 shadow-sm backdrop-blur-sm"
            onClick={addRandomLayer}>
            <Plus className="h-3.5 w-3.5" />
            Добавить слой
          </Button>
        </Panel>
        <Panel
          position="bottom-right"
          className="text-muted-foreground mb-1.5! text-xs">
          *Демонстрация
        </Panel>
      </ReactFlow>
    </div>
  );
};
