import { BookOpen, GraduationCap, School } from 'lucide-react';

type Audience = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const audiences: Audience[] = [
  {
    icon: <School className="h-6 w-6" />,
    title: 'Для школ и кружков',
    description:
      'Готовый инструмент для уроков информатики. Не требует установки ПО — всё работает прямо в браузере.',
  },
  {
    icon: <BookOpen className="h-6 w-6" />,
    title: 'Для новичков в IT',
    description:
      'Мягкий порог входа в самую сложную и востребованную профессию. Первая нейросеть — за один урок.',
  },
  {
    icon: <GraduationCap className="h-6 w-6" />,
    title: 'Для студентов',
    description:
      'Наглядная визуализация того, что рассказывают на лекциях по матанализу. Теория оживает в интерактиве.',
  },
];

export const AudienceSection = () => {
  return (
    <section className="w-full py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <p className="text-primary mb-3 text-sm font-semibold tracking-widest uppercase">
            Целевая аудитория
          </p>
          <h2 className="text-foreground text-3xl font-bold tracking-tight lg:text-4xl">
            Для кого эта платформа
          </h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-base">
            Fabriic создан с одной целью — сделать машинное обучение доступным
            для каждого. Без барьеров.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          {audiences.map((item) => (
            <div
              key={item.title}
              className="bg-card border-border/60 flex flex-col gap-4 rounded-xl border p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
              <div className="bg-primary/10 text-primary w-fit rounded-lg p-2.5">
                {item.icon}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-foreground text-base font-semibold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
