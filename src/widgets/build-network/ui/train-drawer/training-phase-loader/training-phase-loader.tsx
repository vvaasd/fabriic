'use client';

import { CheckCircle2, Loader2 } from 'lucide-react';
import type { TrainingPhase } from '@/features/build-network';
import { cn } from '@/shared/lib/utils';

type Phase = {
  id: TrainingPhase;
  label: string;
};

const PHASES: Phase[] = [
  { id: 'loading-file', label: 'Загрузка данных' },
  { id: 'parsing', label: 'Парсинг датасета' },
  { id: 'training', label: 'Обучение сети' },
];

const PHASE_ORDER: TrainingPhase[] = [
  'idle',
  'loading-file',
  'parsing',
  'training',
  'done',
];

type TrainingPhaseLoaderProps = {
  phase: TrainingPhase;
};

export const TrainingPhaseLoader = ({ phase }: TrainingPhaseLoaderProps) => {
  const currentIndex = PHASE_ORDER.indexOf(phase);

  if (phase === 'idle') return null;

  return (
    <div className="flex items-center gap-2">
      {PHASES.map((step, i) => {
        const stepIndex = i + 1;
        const isCompleted = currentIndex > stepIndex;
        const isActive = currentIndex === stepIndex;

        return (
          <div key={step.id} className="flex items-center gap-2">
            {i > 0 && (
              <div
                className={cn(
                  'h-px w-6 transition-all duration-500',
                  isCompleted || currentIndex > stepIndex
                    ? 'bg-emerald-500'
                    : 'bg-border'
                )}
              />
            )}
            <div className="flex items-center gap-1.5">
              {isCompleted ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              ) : isActive ? (
                <Loader2 className="text-primary h-4 w-4 animate-spin" />
              ) : (
                <div className="border-border h-4 w-4 rounded-full border-2" />
              )}
              <span
                className={cn(
                  'text-xs font-medium transition-colors',
                  isCompleted && 'text-emerald-500',
                  isActive && 'text-foreground',
                  !isCompleted && !isActive && 'text-muted-foreground'
                )}>
                {step.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
