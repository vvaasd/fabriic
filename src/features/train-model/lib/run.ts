import * as tf from '@tensorflow/tfjs';
import { formatToPercent } from '@/shared/lib/utils';
import type { MLConfig, TrainEpoch } from '@/shared/types';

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
  mlConfig: MLConfig,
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
        let accuracy = 0;
        let validationAccuracy = 0;
        if (mlConfig.taskType === 'regression') {
          const currentMae = logs?.mae || 0;
          const valMae = logs?.val_mae || 0;

          const alpha = 200;

          accuracy = Number((100 * Math.exp(-currentMae / alpha)).toFixed(2));
          validationAccuracy = Number(
            (100 * Math.exp(-valMae / alpha)).toFixed(2)
          );
        } else {
          accuracy = formatToPercent(logs?.acc || 0);
          validationAccuracy = formatToPercent(logs?.val_acc || 0);
        }
        console.log(logs, accuracy, validationAccuracy);

        onEpochEnd({
          index: epoch + 1,
          loss: logs?.loss || 0,
          accuracy,
          validationLoss: logs?.val_loss || 0,
          validationAccuracy,
        });
      },
    },
  });

  onFinished();
};
