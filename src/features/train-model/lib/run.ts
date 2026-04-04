import * as tf from '@tensorflow/tfjs';
import { formatToPercent } from '@/shared/lib/utils';
import type { TrainEpoch } from '@/shared/types';

type TrainCallbacks = {
  onEpochEnd: (epoch: TrainEpoch) => void;
  onFinished: () => void;
};

type TrainOptions = TrainCallbacks & {
  xTrain: tf.Tensor;
  yTrain: tf.Tensor;
  epochs: number;
};

export const trainModel = async (
  model: tf.Sequential,
  { xTrain, yTrain, epochs, onEpochEnd, onFinished }: TrainOptions
) => {
  await tf.ready();
  await tf.setBackend('webgl');

  model.summary();

  await model.fit(xTrain, yTrain, {
    epochs: epochs,
    batchSize: 16,
    validationSplit: 0.2,
    shuffle: true,
    yieldEvery: 'batch',
    callbacks: {
      onEpochEnd: async (epoch, logs) => {
        onEpochEnd({
          index: epoch + 1,
          loss: logs?.loss || 0,
          accuracy: formatToPercent(logs?.acc || 0),
          validationLoss: logs?.val_loss || 0,
          validationAccuracy: formatToPercent(logs?.val_acc || 0),
        });
      },
    },
  });

  onFinished();
};
