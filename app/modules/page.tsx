import { BookOpen } from 'lucide-react';
import { GeneralLayout } from '@/app/layouts';
import { MODULES, ModuleCard } from '@/entities/module';
import { constructMetadata } from '@/shared/lib/seo';

export const metadata = constructMetadata({
  title: 'Программа обучения: курсы по нейросетям',
  description:
    'Программа обучения от простых нейронов до сверточных сетей. Проходи теорию, решай практические задачи и стань настоящим ML-инженером вместе с ФабрИИк.',
});

export default async function ModulesPage() {
  return (
    <GeneralLayout>
      <main className="container py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Программа обучения
          </h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Добро пожаловать в ФабрИИк! Выбирай модуль, изучай работу алгоритмов
            под капотом и строй свои собственные ML-архитектуры
            без&nbsp;сложного кода.
          </p>
        </div>
        {MODULES.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((module) => (
              <ModuleCard key={module.slug} module={module} />
            ))}
          </div>
        ) : (
          <div className="border-border bg-muted/40 flex flex-col items-center justify-center rounded-xl border border-dashed py-20">
            <BookOpen className="text-muted-foreground/40 mb-3 size-10" />
            <p className="text-muted-foreground text-lg font-medium">
              Упражнений пока нет
            </p>
            <p className="text-muted-foreground/70 mt-1 text-sm">
              Они появятся здесь, как только будут добавлены.
            </p>
          </div>
        )}
      </main>
    </GeneralLayout>
  );
}
