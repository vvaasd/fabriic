import type { Module } from '../types';

export const MODULES: Module[] = [
  {
    id: 1,
    slug: 'intro-to-neural-networks',
    title: 'Основы: Первая нейросеть',
    description: 'Узнаем, как работает полносвязный слой и обучим ИИ логике.',
    theory: {
      tags: ['Основы', 'Dense'],
      durationMin: 10,
      mdSrc: '/content/theory/module-1.md',
    },
    practice: {
      inputLabel: '2 числа (Координаты)',
      outputLabel: '1 число (Класс)',
      constraints: {
        maxNodes: 5,
        allowedLayers: ['dense', 'dropout'],
      },
      validation: {
        minLayers: 3,
        requiredLayers: ['dense'],
      },
      hint: 'Попробуй добавить хотя бы один Dense слой между Входом и Выходом.',
    },
  },
  {
    id: 2,
    slug: 'computer-vision-basics',
    title: 'Зрение ИИ: Сверточные\u00A0сети',
    description: 'Научим платформу отличать рукописные цифры с помощью Conv2D.',
    theory: {
      tags: ['Зрение', 'CNN', 'Images'],
      durationMin: 15,
      mdSrc: '/content/theory/module-3.md',
    },
    practice: {
      inputLabel: 'Картинка 28x28 (MNIST)',
      outputLabel: '10 вероятностей (Цифры)',
      constraints: {
        maxNodes: 8,
        allowedLayers: ['conv', 'pool', 'flatten', 'dense', 'batch-norm'],
      },
      validation: {
        minLayers: 4,
        requiredLayers: ['conv', 'flatten', 'dense'],
        expectedAccuracy: 0.85,
      },
      hint: 'Не забудь использовать Flatten перед тем, как подключать выходной слой!',
    },
  },
];
