import type { Step } from '@/shared/ui/kit';
import HowItWorks from '@/shared/ui/kit/how-it-works';

const features: Step[] = [
  {
    title: 'Изучай теорию',
    description:
      'Простые и понятные лонгриды без лишней математики. Разбираем архитектуры на живых примерах.',
    colors: {
      bg: 'bg-blue-50 dark:bg-blue-500/10',
      text: 'text-blue-500 dark:text-blue-400',
      border: 'border-blue-100 dark:border-blue-500/20',
    },
  },
  {
    title: 'Проектируй',
    description:
      'Визуальный редактор слоев. Собирай нейросеть перетаскиванием блоков — от Dense до Conv2D.',
    colors: {
      bg: 'bg-purple-50 dark:bg-purple-500/10',
      text: 'text-purple-500 dark:text-purple-400',
      border: 'border-purple-100 dark:border-purple-500/20',
    },
  },
  {
    title: 'Обучай прямо в браузере',
    description:
      'Никаких серверов и Python. Запускай тренировку модели на реальных датасетах (MNIST, Fashion) мощностями своего устройства.',
    colors: {
      bg: 'bg-orange-50 dark:bg-orange-500/10',
      text: 'text-orange-500 dark:text-orange-400',
      border: 'border-orange-100 dark:border-orange-500/20',
    },
  },
  {
    title: 'Анализируй результат',
    description:
      'Наблюдай за графиками Loss и Accuracy в реальном времени. Находи ошибки, борись с переобучением и тюнингуй сеть.',
    colors: {
      bg: 'bg-emerald-50 dark:bg-emerald-500/10',
      text: 'text-emerald-500 dark:text-emerald-400',
      border: 'border-emerald-100 dark:border-emerald-500/20',
    },
  },
];

export const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="w-full">
      <div className="container py-16 text-center">
        <p className="text-primary mb-3 text-sm font-semibold tracking-widest uppercase">
          Процесс обучения
        </p>
        <h2 className="text-foreground text-3xl font-bold tracking-tight lg:text-4xl">
          Как проходит обучение
        </h2>
        <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-base">
          Четыре шага от теории к работающей модели — без единой строчки кода и
          сложных настроек окружения.
        </p>
      </div>

      <HowItWorks features={features} />
    </section>
  );
};
