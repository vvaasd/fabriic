import { addEdge, applyEdgeChanges, applyNodeChanges } from '@xyflow/react';
import type {
  Edge,
  Node,
  OnConnect,
  OnEdgesChange,
  OnNodesChange,
} from '@xyflow/react';
import { createStore } from 'zustand';
import { LAYER_REGISTRY } from '@/entities/layer';
import type { Module } from '@/entities/module';
import type { LayerVariant } from '@/shared/types';

type BuildNetworkState = {
  nodes: Node[];
  edges: Edge[];
  selectedNodes: Node[];
};

type BuildNetworkActions = {
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addLayer: (variant: LayerVariant) => void;
  updateNodeOption: (
    nodeId: string,
    optionKey: string,
    value: string | number
  ) => void;
};

export type BuildNetworkStore = BuildNetworkState & BuildNetworkActions;

const createInitialState = (module: Module): BuildNetworkState => ({
  nodes: [
    {
      id: 'input',
      position: { x: 0, y: 0 },
      type: 'layer',
      data: {
        variant: 'input',
        options: { label: module.practice.inputLabel },
      },
    },
    {
      id: 'output',
      position: { x: 700, y: 0 },
      type: 'layer',
      data: {
        variant: 'output',
        options: { label: module.practice.outputLabel },
      },
    },
  ],
  edges: [
    { id: 'input-output', source: 'input', target: 'output', animated: true },
  ],
  selectedNodes: [],
});

export const createBuildNetworkStore = (module: Module) =>
  createStore<BuildNetworkStore>()((set) => ({
    ...createInitialState(module),

    onNodesChange: (changes) =>
      set((state) => {
        const nodes = applyNodeChanges(changes, state.nodes);
        const selectedNodes = nodes.filter((node) => node.selected);
        return { nodes, selectedNodes };
      }),

    onEdgesChange: (changes) =>
      set((state) => ({ edges: applyEdgeChanges(changes, state.edges) })),

    onConnect: (params) =>
      set((state) => {
        if (params.source === params.target) {
          return state;
        }

        const isSourceAlreadyUsed = state.edges.some(
          (edge) => edge.source === params.source
        );
        const isTargetAlreadyUsed = state.edges.some(
          (edge) => edge.target === params.target
        );

        if (isSourceAlreadyUsed || isTargetAlreadyUsed) {
          return state;
        }

        return { edges: addEdge({ ...params, animated: true }, state.edges) };
      }),

    addLayer: (variant) =>
      set((state) => {
        const layer = LAYER_REGISTRY[variant];
        const middleNodes = state.nodes.filter(
          (n) => n.id !== 'input' && n.id !== 'output'
        );

        let idSlug = 0;
        state.nodes.forEach((node) => {
          if (node.id.startsWith(variant)) {
            idSlug = Math.max(Number(node.id.split('-')[1]), idSlug);
          }
        });
        idSlug++;

        const newNode: Node = {
          id: `${variant}-${idSlug}`,
          position: { x: 200 + middleNodes.length * 180, y: 0 },
          type: 'layer',
          data: { variant, options: { ...layer.defaultOptions } },
        };
        return { nodes: [...state.nodes, newNode] };
      }),

    updateNodeOption: (nodeId, optionKey, value) =>
      set((state) => {
        const nextNodes = state.nodes.map((node) => {
          if (node.id === nodeId) {
            return {
              ...node,
              data: {
                ...node.data,
                options: {
                  ...(node.data.options as Record<string, unknown>),
                  [optionKey]: value,
                },
              },
            };
          }
          return node;
        });

        return {
          nodes: nextNodes,
          selectedNodes: nextNodes.filter((node) => node.selected),
        };
      }),
  }));
