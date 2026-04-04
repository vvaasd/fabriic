'use client';

import {
  BrainCircuit,
  RotateCcw,
  Square,
  ArrowRight,
  AlignVerticalDistributeCenter,
} from 'lucide-react';
import Link from 'next/link';
import { useBuildNetworkStore } from '@/features/build-network';
import { getModuleNeighbors, MODULES } from '@/entities/module';
import { ROUTER_PATHS } from '@/shared/const';
import { MagneticDrawer, Button, Separator } from '@/shared/ui/kit';
import { ResultGauge } from './result-gauge';
import type { TrainDrawerProps } from './train-drawer.types';
import { TrainingPhaseLoader } from './training-phase-loader';
import { TrainingProgressChart } from './training-progress-chart';

export const TrainDrawer = ({}: TrainDrawerProps) => {
  const isDrawerOpen = useBuildNetworkStore((s) => s.isDrawerOpen);
  const epochs = useBuildNetworkStore((s) => s.epochs);
  const moduleData = useBuildNetworkStore((s) => s.module);
  const trainingPhase = useBuildNetworkStore((s) => s.trainingPhase);
  const setIsDrawerOpen = useBuildNetworkStore((s) => s.setIsDrawerOpen);
  const setTrainingPhase = useBuildNetworkStore((s) => s.setTrainingPhase);
  const resetNetwork = useBuildNetworkStore((s) => s.resetNetwork);

  const { expectedAccuracy } = moduleData.practice.validation;
  const { epochsCount } = moduleData.practice.mlConfig;

  const currentEpoch = epochs.length;
  const resultAccuracy =
    epochs.length > 0 ? epochs[epochs.length - 1].validationAccuracy : null;

  const isTraining = trainingPhase === 'training';
  const isDone = trainingPhase === 'done';

  const handleStopTraining = () => setTrainingPhase('idle');
  const handleReset = () => {
    resetNetwork();
    setIsDrawerOpen(false);
  };
  const handleNextModule = () => setIsDrawerOpen(false);
  const handleImprove = () => setIsDrawerOpen(false);

  const { next } = getModuleNeighbors(moduleData.slug);

  return (
    <MagneticDrawer
      open={isDrawerOpen}
      onOpenChange={setIsDrawerOpen}
      snapPoints={[0.95, 1]}>
      <div className="flex flex-col gap-5 pb-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="bg-primary/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
              <BrainCircuit className="text-primary h-5 w-5" />
            </div>
            <div>
              <h2 className="text-foreground text-lg font-semibold tracking-tight">
                Обучение модели
              </h2>
              <p className="text-muted-foreground text-sm">
                Мониторинг процесса обучения нейронной сети
              </p>
            </div>
          </div>

          <Button
            variant="destructive"
            size="sm"
            className="shrink-0"
            onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить схему
          </Button>
        </div>

        {/* Phase loader */}
        {trainingPhase !== 'idle' && (
          <div className="bg-muted/30 flex items-center justify-between rounded-xl px-4 py-3">
            <TrainingPhaseLoader phase={trainingPhase} />
            {isTraining && (
              <Button
                variant="destructive"
                size="sm"
                onClick={handleStopTraining}>
                <Square className="h-3 w-3 fill-current" />
                Прервать
              </Button>
            )}
          </div>
        )}

        <Separator />

        {/* Main grid: left = chart + epochs, right = gauge + buttons */}
        <div className="grid grid-cols-[1fr_220px] gap-6">
          {/* Left column */}
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-muted-foreground mb-2 text-xs font-medium tracking-wide uppercase">
                Точность обучения
              </p>
              <TrainingProgressChart
                epochs={epochs}
                expectedAccuracy={expectedAccuracy}
              />
            </div>

            <Separator />

            <div className="flex flex-col items-center justify-center gap-2">
              <div className="flex items-baseline gap-1">
                <span className="text-foreground text-3xl font-bold tabular-nums">
                  {currentEpoch}
                </span>
                <span className="text-muted-foreground text-sm">
                  / {epochsCount}
                </span>
              </div>
              <p className="text-muted-foreground mb-1 text-xs font-medium tracking-wide uppercase">
                Эпох пройдено
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Результат
            </p>

            <ResultGauge
              value={isDone && resultAccuracy !== null ? resultAccuracy : null}
              expectedAccuracy={expectedAccuracy}
            />

            <div className="flex w-full flex-col gap-2">
              <Button
                variant="outline"
                className="w-full"
                onClick={handleImprove}>
                <AlignVerticalDistributeCenter />
                Изменить слои
              </Button>

              <Button asChild className="w-full" onClick={handleNextModule}>
                <Link
                  href={
                    ROUTER_PATHS.HOME +
                    ROUTER_PATHS.MODULE_PRACTICE(next?.slug || MODULES[0].slug)
                  }>
                  {next?.slug ? 'Следующий модуль' : 'Другой модуль'}
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MagneticDrawer>
  );
};
