'use client';

import { Play } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { useBuildNetworkStore } from '@/features/build-network';
import {
  buildAndCompileModel,
  trainModel,
  loadDataset,
} from '@/features/train-model';
import { getLayersSequence } from '@/entities/layer';
import {
  useModulesProgressQuery,
  useUpsertPracticeMutation,
} from '@/entities/module';
import { Button } from '@/shared/ui/kit';
import type { TrainButtonProps } from './train-button.types';

export const TrainButton = ({}: TrainButtonProps) => {
  const { mutateAsync: upsertPractice } = useUpsertPracticeMutation();
  const { data: modulesProgressData } = useModulesProgressQuery();

  const epochs = useBuildNetworkStore((s) => s.epochs);
  const nodes = useBuildNetworkStore((s) => s.nodes);
  const edges = useBuildNetworkStore((s) => s.edges);
  const moduleData = useBuildNetworkStore((s) => s.module);
  const addEpoch = useBuildNetworkStore((s) => s.addEpoch);
  const clearEpochs = useBuildNetworkStore((s) => s.clearEpochs);
  const setIsDrawerOpen = useBuildNetworkStore((s) => s.setIsDrawerOpen);
  const setTrainingPhase = useBuildNetworkStore((s) => s.setTrainingPhase);
  const trainingPhase = useBuildNetworkStore((s) => s.trainingPhase);

  const mlConfig = moduleData.practice.mlConfig;

  useEffect(() => {
    if (trainingPhase !== 'done') {
      return;
    }

    const currentModuleProgress = modulesProgressData?.find(
      (module) => module.moduleId === moduleData.id
    );

    const newAccuracy = epochs[epochs.length - 1].validationAccuracy;

    if (
      !currentModuleProgress?.practiceScore ||
      currentModuleProgress.practiceScore < newAccuracy
    ) {
      try {
        upsertPractice({
          moduleId: moduleData.id,
          practiceScore: newAccuracy,
        });
        toast.success('Новый рекорд сохранен!');
      } catch (error) {
        toast.error('Ошибка сохранения рекорда');
        console.error(error);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trainingPhase]);

  const handleRunTraining = async () => {
    let xTrain = null;
    let yTrain = null;

    try {
      const sortedLayers = getLayersSequence(nodes, edges);
      clearEpochs();
      setTrainingPhase('loading-file');
      setIsDrawerOpen(true);

      const model = buildAndCompileModel(sortedLayers, mlConfig);

      setTrainingPhase('parsing');
      const dataset = await loadDataset(mlConfig);
      xTrain = dataset.xTrain;
      yTrain = dataset.yTrain;

      setTrainingPhase('training');
      await trainModel(model, mlConfig, {
        epochs: mlConfig.epochsCount,
        xTrain,
        yTrain,
        onEpochEnd: (epoch) => {
          addEpoch(epoch);
        },
        onFinished: async () => {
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
    } finally {
      xTrain?.dispose();
      yTrain?.dispose();
    }
  };

  return (
    <Button
      size="lg"
      onClick={handleRunTraining}
      disabled={trainingPhase !== 'idle' && trainingPhase !== 'done'}>
      Начать обучение <Play />
    </Button>
  );
};
