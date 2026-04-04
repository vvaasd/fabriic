import * as tf from '@tensorflow/tfjs';
import type { LayerNodeType } from '@/entities/layer';
import type { MLConfig } from '@/shared/types';

const LEARNING_RATE = 0.001;

export const buildAndCompileModel = (
  layers: LayerNodeType[],
  mlConfig: MLConfig
) => {
  const model = tf.sequential();

  const hiddenLayers = layers.filter(
    (l) => l.data.variant !== 'input' && l.data.variant !== 'output'
  );

  hiddenLayers.forEach((layer, index) => {
    const isFirstLayer = index === 0;
    const inputShape = isFirstLayer ? mlConfig.inputShape : undefined;

    switch (layer.data.variant) {
      case 'dense':
        model.add(
          tf.layers.dense({
            inputShape,
            units: layer.data.options.neurons,
            activation: layer.data.options.activationFunction,
          })
        );

        break;

      case 'conv':
        model.add(
          tf.layers.conv2d({
            inputShape,
            filters: layer.data.options.filters,
            kernelSize: layer.data.options.kernelSize,
            activation: 'relu',
          })
        );
        break;

      case 'dropout':
        model.add(
          tf.layers.dropout({
            inputShape,
            rate: layer.data.options.percent,
          })
        );
        break;

      case 'flatten':
        model.add(tf.layers.flatten({ inputShape }));
        break;

      case 'batch-norm':
        model.add(tf.layers.batchNormalization({ inputShape }));
        break;

      case 'pool':
        model.add(
          tf.layers.maxPooling2d({
            inputShape,
            poolSize: [2, 2],
          })
        );
        break;

      case 'input':
        break;
      case 'output':
        break;
    }
  });

  // Выходной слой (Output)
  model.add(
    tf.layers.dense({
      units: mlConfig.outputUnits,
      activation: mlConfig.outputActivation,
    })
  );

  model.compile({
    optimizer: tf.train.adam(LEARNING_RATE),
    loss: mlConfig.lossFunction,
    metrics: mlConfig.taskType === 'regression' ? ['mse'] : ['accuracy'],
  });

  return model;
};
