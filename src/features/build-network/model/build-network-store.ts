import { addEdge, applyEdgeChanges, applyNodeChanges } from '@xyflow/react';
import type {
  Edge,
  OnConnect,
  OnEdgesChange,
  OnNodesChange,
} from '@xyflow/react';
import { createStore } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { LAYER_REGISTRY, LayerNodeType } from '@/entities/layer';
import type { Module } from '@/entities/module';
import type { LayerVariant, TrainEpoch } from '@/shared/types';

export type TrainingPhase =
  | 'idle'
  | 'loading-file'
  | 'parsing'
  | 'training'
  | 'done';

type BuildNetworkState = {
  nodes: LayerNodeType[];
  edges: Edge[];
  selectedNodes: LayerNodeType[];
  module: Module;
  epochs: TrainEpoch[];
  isDrawerOpen: boolean;
  trainingPhase: TrainingPhase;
};

type BuildNetworkActions = {
  onNodesChange: OnNodesChange<LayerNodeType>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addLayer: (variant: LayerVariant) => void;
  updateNodeOption: (
    nodeId: string,
    optionKey: string,
    value: string | number
  ) => void;
  addEpoch: (epoch: TrainEpoch) => void;
  clearEpochs: () => void;
  setIsDrawerOpen: (isDrawerOpen: boolean) => void;
  setTrainingPhase: (phase: TrainingPhase) => void;
  resetNetwork: () => void;
};

export type BuildNetworkStore = BuildNetworkState & BuildNetworkActions;

const createInitialState = (module: Module): BuildNetworkState => ({
  nodes: [
    {
      id: 'input',
      position: { x: 0, y: 0 },
      type: 'layer',
      deletable: false,
      data: {
        variant: 'input',
        options: { label: module.practice.inputLabel },
      },
    },
    {
      id: 'output',
      position: { x: 700, y: 0 },
      type: 'layer',
      deletable: false,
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
  module,
  epochs: [],
  isDrawerOpen: false,
  trainingPhase: 'idle',
});

export const createBuildNetworkStore = (module: Module) =>
  createStore<BuildNetworkStore>()(
    persist(
      (set) => ({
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

            return {
              edges: addEdge({ ...params, animated: true }, state.edges),
            };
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
                const splittedId = node.id.split('-');
                idSlug = Math.max(
                  Number(splittedId[splittedId.length - 1]),
                  idSlug
                );
              }
            });
            idSlug++;

            const options: Record<string, unknown> = {};

            for (const key in layer.fields) {
              options[key] = (
                layer.fields as Record<string, { defaultValue: unknown }>
              )[key].defaultValue;
            }

            const newNode = {
              id: `${variant}-${idSlug}`,
              position: { x: 200 + middleNodes.length * 180, y: 0 },
              type: 'layer',
              data: {
                variant,
                options,
              },
            } as LayerNodeType;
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
                      ...node.data.options,
                      [optionKey]: value,
                    },
                  },
                };
              }
              return node;
            }) as LayerNodeType[];

            return {
              nodes: nextNodes,
              selectedNodes: nextNodes.filter((node) => node.selected),
            };
          }),

        addEpoch: (epoch) =>
          set((state) => ({
            epochs: [...state.epochs, epoch],
          })),

        clearEpochs: () =>
          set(() => ({
            epochs: [],
          })),

        setIsDrawerOpen: (isDrawerOpen) => set(() => ({ isDrawerOpen })),

        setTrainingPhase: (trainingPhase) => set(() => ({ trainingPhase })),

        resetNetwork: () =>
          set((state) => ({
            ...createInitialState(state.module),
            isDrawerOpen: state.isDrawerOpen,
          })),
      }),
      {
        name: `build-network-storage-${module.id}`,
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          nodes: state.nodes,
          edges: state.edges,
        }),
      }
    )
  );
