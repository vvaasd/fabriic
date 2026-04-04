export type LayerVariant =
  | 'input'
  | 'output'
  | 'dense'
  | 'dropout'
  | 'batch-norm'
  | 'conv'
  | 'conv3d'
  | 'pool'
  | 'flatten';

export type MlTaskType =
  | 'binary-classification'
  | 'regression'
  | 'image-classification';

export type MLConfig = {
  taskType: MlTaskType;
  datasetName: string;
  inputShape: number[];
  epochsCount: number;
  outputUnits: number;
  normalizeInput: boolean;
  outputActivation: 'sigmoid' | 'linear' | 'softmax';
  lossFunction:
    | 'binaryCrossentropy'
    | 'meanSquaredError'
    | 'categoricalCrossentropy';
};

export type MlActivationFunction = 'relu' | 'sigmoid' | 'tanh';

export type TrainEpoch = {
  index: number;
  accuracy: number;
  loss: number;
  validationAccuracy: number;
  validationLoss: number;
};
