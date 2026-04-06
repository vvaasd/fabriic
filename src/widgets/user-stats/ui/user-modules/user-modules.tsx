'use client';

import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useModulesProgressQuery, MODULES } from '@/entities/module';
import { ROUTER_PATHS } from '@/shared/const';
import { cn } from '@/shared/lib/utils';
import { Skeleton } from '@/shared/ui/kit';

export const UserModules = () => {
  const { data: progressData, isLoading } = useModulesProgressQuery();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  const progressMap = new Map(progressData?.map((p) => [p.moduleId, p]) || []);

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold tracking-tight">
        Ваш прогресс в модулях
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {MODULES.map((module) => {
          const progress = progressMap.get(module.id);
          const isPassed = progress?.testPassed ?? false;
          const score = progress?.practiceScore;

          const expectedAccuracy = module.practice.validation.expectedAccuracy;
          const isPracticePassed =
            score !== undefined && score !== null && score >= expectedAccuracy;

          return (
            <Link
              key={module.id}
              href={ROUTER_PATHS.HOME + ROUTER_PATHS.MODULE(module.slug)}
              className="group bg-card ring-border/50 hover:ring-primary/50 relative flex flex-col gap-4 rounded-xl p-5 ring-1 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-start justify-between gap-4">
                <h3 className="group-hover:text-primary text-base leading-snug font-semibold tracking-tight transition-colors">
                  {module.title}
                </h3>
                <ArrowRight className="text-muted-foreground group-hover:text-primary h-4 w-4 shrink-0 transition-colors" />
              </div>

              <div className="mt-auto flex flex-col gap-2">
                <div
                  className={cn(
                    'flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-semibold',
                    isPassed
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'bg-muted text-muted-foreground'
                  )}>
                  {isPassed ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Тест пройден
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3.5 w-3.5" /> Тест не пройден
                    </>
                  )}
                </div>

                <div
                  className={cn(
                    'flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-semibold',
                    score === undefined || score === null
                      ? 'bg-muted text-muted-foreground'
                      : isPracticePassed
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-500'
                  )}>
                  {score === undefined || score === null ? (
                    'Практика не начата'
                  ) : (
                    <>
                      Практика: {score}%{!isPracticePassed && ' (Ниже цели)'}
                    </>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
