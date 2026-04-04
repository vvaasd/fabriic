import * as tf from '@tensorflow/tfjs';

export const predict = (model: tf.Sequential, inputData: number[]) => {
  return tf.tidy(() => {
    const inputTensor = tf.tensor2d([inputData]);

    const prediction = model.predict(inputTensor) as tf.Tensor;

    return prediction.dataSync();
  });
};
