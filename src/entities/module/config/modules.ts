import type { Module } from '../types';

export const MODULES: Module[] = [
  {
    id: 1,
    slug: 'intro-to-neural-networks',
    title: 'Первая нейросеть',
    description: 'Узнаем, как работает полносвязный слой и обучим ИИ логике.',
    theory: {
      tags: ['Основы', 'Dense'],
      durationMin: 10,
      mdSrc: '/content/modules/intro-to-neural-networks.md',
    },
    practice: {
      task: 'Собери нейросеть из слоев Dense, чтобы разделить точки на плоскости на два класса (задача XOR). Одной линии тут не хватит — используй скрытый слой!',
      inputLabel: '2 числа (Координаты)',
      outputLabel: '1 число (Класс: 0 или 1)',
      constraints: {
        maxNodes: 5,
        allowedLayers: ['dense', 'dropout'],
      },
      validation: {
        minLayers: 3,
        requiredLayers: ['dense'],
        expectedAccuracy: 85,
      },
      hint: 'Попробуй добавить хотя бы один слой "Dense" между Входом и Выходом.',
      mlConfig: {
        taskType: 'binary-classification',
        datasetName: 'xor',
        inputShape: [2],
        outputUnits: 1,
        epochsCount: 50,
        normalizeInput: false,
        outputActivation: 'sigmoid',
        lossFunction: 'binaryCrossentropy',
      },
    },
  },
  {
    id: 2,
    slug: 'deep-learning-regression',
    title: 'Глубокое обучение: Регрессия',
    description:
      'Соберем глубокую нейросеть для предсказания цен на недвижимость.',
    theory: {
      tags: ['Глубокое обучение', 'Регрессия'],
      durationMin: 15,
      mdSrc: '/content/modules/deep-learning-regression.md',
    },
    practice: {
      task: 'Построй "глубокую" нейросеть из нескольких слоев Dense, чтобы предсказывать точную стоимость недвижимости (задача регрессии). Используй минимум два скрытых слоя для поиска сложных закономерностей!',
      inputLabel: '2 признака (Площадь, Комнаты)',
      outputLabel: 'Цена квартиры',
      constraints: {
        maxNodes: 6,
        allowedLayers: ['dense', 'dropout', 'batch-norm'],
      },
      validation: {
        minLayers: 4,
        requiredLayers: ['dense'],
        expectedAccuracy: 85,
      },
      hint: 'Секрет "глубокого" обучения — в использовании нескольких слоев подряд. Добавь два слоя Dense.',
      mlConfig: {
        taskType: 'regression',
        datasetName: 'houses',
        normalizeInput: false,
        epochsCount: 50,
        inputShape: [13],
        outputUnits: 1,
        outputActivation: 'linear',
        lossFunction: 'meanSquaredError',
      },
    },
  },
  {
    id: 3,
    slug: 'computer-vision-basics',
    title: 'Зрение ИИ: Сверточные сети',
    description:
      'Научим платформу отличать рукописные цифры с помощью слоя Conv2D.',
    theory: {
      tags: ['Зрение', 'CNN', 'Images'],
      durationMin: 15,
      mdSrc: '/content/modules/computer-vision-basics.md',
    },
    practice: {
      task: 'Научи нейросеть "видеть" рукописные цифры! Собери пайплайн из Сверточного слоя (Conv2D) для поиска контуров, Выпрямителя (Flatten) для превращения картинки в линию и Плотного слоя (Dense) для принятия решения.',
      inputLabel: 'Картинка 28x28 (MNIST)',
      outputLabel: '10 вероятностей (Цифры)',
      constraints: {
        maxNodes: 8,
        allowedLayers: [
          'conv',
          'pool',
          'flatten',
          'dense',
          'batch-norm',
          'dropout',
        ],
      },
      validation: {
        minLayers: 4,
        requiredLayers: ['conv', 'flatten', 'dense'],
        expectedAccuracy: 85,
      },
      hint: 'Сверточный слой выдает квадраты, а Dense понимает только линии. Не забудь слой Flatten!',
      mlConfig: {
        taskType: 'image-classification',
        datasetName: 'mnist',
        normalizeInput: false,
        epochsCount: 15,
        inputShape: [28, 28, 1],
        outputUnits: 10,
        outputActivation: 'softmax',
        lossFunction: 'categoricalCrossentropy',
      },
    },
  },
  {
    id: 4,
    slug: 'ai-engineer-tuning',
    title: 'Тюнинг сети',
    description:
      'Исправляем плохую архитектуру: повышаем точность и боремся с переобучением.',
    theory: {
      tags: ['Тюнинг', 'Overfitting', 'Dropout'],
      durationMin: 20,
      mdSrc: '/content/modules/ai-engineer-tuning.md',
    },
    practice: {
      task: 'Создай сверточную сеть для распознавания 10 видов одежды. Твоя главная проблема — переобучение. Сеть начнет зубрить пиксели! Обязательно используй слой Dropout, чтобы заставить ее выучить реальные формы вещей.',
      inputLabel: 'Картинка 32x32 (Одежда)',
      outputLabel: '5 вероятностей (Типы одежды)',
      constraints: {
        maxNodes: 10,
        allowedLayers: [
          'conv',
          'conv3d',
          'pool',
          'flatten',
          'dense',
          'batch-norm',
          'dropout',
        ],
      },
      validation: {
        minLayers: 5,
        requiredLayers: ['conv', 'flatten', 'dropout'],
        expectedAccuracy: 88,
      },
      hint: 'Сеть быстро заучивает картинки наизусть. Добавь слой "Dropout" перед выходным слоем.',
      mlConfig: {
        taskType: 'image-classification',
        datasetName: 'fashion-mnist',
        normalizeInput: false,
        epochsCount: 15,
        inputShape: [32, 32, 3],
        outputUnits: 10,
        outputActivation: 'softmax',
        lossFunction: 'categoricalCrossentropy',
      },
    },
  },
];
