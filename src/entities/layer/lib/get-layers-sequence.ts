import type { Edge } from '@xyflow/react';
import type { LayerNodeType } from '../types';

const findNodeById = (nodes: LayerNodeType[], id: string) => {
  const targetNode = nodes.find((node) => node.id === id);
  if (!targetNode) {
    throw new Error('Ошибка идентификаторов слоев');
  }
  return targetNode;
};

export const getLayersSequence = (
  nodes: LayerNodeType[],
  edges: Edge[]
): LayerNodeType[] => {
  const layers: LayerNodeType[] = [];

  const inputEdge = edges.find((edge) => edge.source === 'input');
  if (!inputEdge) {
    throw new Error('Слой ввода не имеет соединений!');
  }

  if (inputEdge.target === 'output') {
    throw new Error('Добавьте хотя бы один скрытый слой в цепочку');
  }

  const inputNode = findNodeById(nodes, 'input');

  layers.push(inputNode);

  let currentEdge = inputEdge;

  while (currentEdge) {
    if (currentEdge.target === 'output') {
      const targetNode = findNodeById(nodes, currentEdge.target);
      layers.push(targetNode);
      break;
    }

    const currentEdgeIndex = edges.findIndex(
      (edge) => edge.source === currentEdge.target
    );
    if (currentEdgeIndex === -1) {
      throw new Error('Отсутствует cвязь между слоем ввода и вывода!');
    }

    const targetNode = nodes.find((node) => node.id === currentEdge.target);
    if (!targetNode) {
      throw new Error('Ошибка идентификаторов слоев');
    }

    layers.push(targetNode);

    currentEdge = edges[currentEdgeIndex];
  }

  return layers;
};
