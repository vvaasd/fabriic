import * as tf from '@tensorflow/tfjs';
import { SITE_URL } from '@/shared/const';
import type { MLConfig } from '@/shared/types';

const fetchDataset = async (name: string): Promise<string> => {
  const response = await fetch(`${SITE_URL}/datasets/${name}.csv`);

  if (!response.ok) {
    throw new Error(`Ошибка загрузки датасета: ${name}`);
  }

  const text = await response.text();
  return text;
};

const shuffleDataset = (dataLines: string[]): void => {
  for (let i = dataLines.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [dataLines[i], dataLines[j]] = [dataLines[j], dataLines[i]];
  }
};

const findLabelIndex = (headers: string[]): number => {
  let index = headers.findIndex(
    (header) =>
      header.toLowerCase().includes('label') ||
      header.toLowerCase().includes('class')
  );

  if (index === -1) {
    index = 0; // Если не нашли, предполагаем, что это 0
  }

  return index;
};

export const loadDataset = async (mlConfig: MLConfig) => {
  const text = await fetchDataset(mlConfig.datasetName);

  const lines = text.split('\n').filter((line) => line.trim().length > 0);
  const headers = lines[0].split(',');
  const dataLines = lines.slice(1);

  const labelIndex = findLabelIndex(headers);

  shuffleDataset(dataLines);

  const numRows = Math.min(dataLines.length, 10000);
  const numCols = mlConfig.inputShape.reduce((a, b) => a * b, 1);

  const xBuffer = new Float32Array(numRows * numCols);
  const yBuffer = new Float32Array(numRows);

  // fill buffers
  for (let i = 0; i < numRows; i++) {
    const values = dataLines[i].split(',');

    yBuffer[i] = parseFloat(values[labelIndex]);

    let xCursor = 0;
    for (let j = 0; j < values.length; j++) {
      if (j === labelIndex) continue;

      if (xCursor < numCols) {
        const pixelValue = parseFloat(values[j]);
        xBuffer[i * numCols + xCursor] = mlConfig.normalizeInput
          ? pixelValue / 255.0
          : pixelValue;
        xCursor++;
      }
    }
  }

  return tf.tidy(() => {
    let xTrain = tf.tensor2d(xBuffer, [numRows, numCols]);
    xTrain = xTrain.reshape([-1, ...mlConfig.inputShape]);

    let yTrain: tf.Tensor;

    if (mlConfig.outputUnits === 1) {
      yTrain = tf.tensor2d(yBuffer, [numRows, 1]);
    } else {
      const yTensor1D = tf.tensor1d(yBuffer, 'int32');
      yTrain = tf.oneHot(yTensor1D, mlConfig.outputUnits);
    }

    return { xTrain, yTrain };
  });
};
