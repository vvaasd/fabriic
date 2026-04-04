'use client';

import { Play } from 'lucide-react';
import { toast } from 'sonner';
import { useBuildNetworkStore } from '@/features/build-network';
import {
  buildAndCompileModel,
  trainModel,
  loadDataset,
} from '@/features/train-model';
import { getLayersSequence } from '@/entities/layer';
import { Button } from '@/shared/ui/kit';
import type { TrainButtonProps } from './train-button.types';

export const TrainButton = ({}: TrainButtonProps) => {
  const nodes = useBuildNetworkStore((s) => s.nodes);
  const edges = useBuildNetworkStore((s) => s.edges);
  const moduleData = useBuildNetworkStore((s) => s.module);
  const addEpoch = useBuildNetworkStore((s) => s.addEpoch);
  const clearEpochs = useBuildNetworkStore((s) => s.clearEpochs);
  const setIsDrawerOpen = useBuildNetworkStore((s) => s.setIsDrawerOpen);
  const setTrainingPhase = useBuildNetworkStore((s) => s.setTrainingPhase);

  const mlConfig = moduleData.practice.mlConfig;

  const handleRunTraining = async () => {
    try {
      clearEpochs();
      setTrainingPhase('loading-file');
      setIsDrawerOpen(true);
      const sortedLayers = getLayersSequence(nodes, edges);

      const model = buildAndCompileModel(sortedLayers, mlConfig);

      setTrainingPhase('parsing');
      const { xTrain, yTrain } = await loadDataset(mlConfig);

      setTrainingPhase('training');
      await trainModel(model, {
        epochs: mlConfig.epochsCount,
        xTrain,
        yTrain,
        onEpochEnd: (epoch) => {
          addEpoch(epoch);
          console.log(epoch);
        },
        onFinished: () => {
          setTrainingPhase('done');
          toast.success('Обучение завершено!');
        },
      });
    } catch (error) {
      setTrainingPhase('idle');
      toast.error(
        (error as Error)?.message || 'Ошибка сборки сети. Проверьте слои!'
      );
      console.error(error);
    }
  };

  return (
    <Button size="lg" onClick={handleRunTraining}>
      Начать обучение <Play />
    </Button>
  );
};
