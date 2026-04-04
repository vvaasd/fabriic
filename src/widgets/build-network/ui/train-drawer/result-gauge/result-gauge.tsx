'use client';

import { CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import {
  Gauge,
  GaugeIndicator,
  GaugeTrack,
  GaugeRange,
  GaugeValueText,
  GaugeLabel,
} from '@/shared/ui/kit';

type ResultGaugeProps = {
  value: number | null;
  expectedAccuracy: number;
};

const getGaugeColorClass = (value: number, expected: number): string => {
  if (value >= expected) return 'text-emerald-500';
  if (value >= expected * 0.8) return 'text-amber-500';
  return 'text-destructive';
};

export const ResultGauge = ({ value, expectedAccuracy }: ResultGaugeProps) => {
  const isPassed = value !== null && value >= expectedAccuracy;
  const colorClass =
    value !== null
      ? getGaugeColorClass(value, expectedAccuracy)
      : 'text-muted-foreground';

  return (
    <div className="flex flex-col items-center gap-4">
      <Gauge
        value={value}
        max={100}
        size={180}
        thickness={14}
        startAngle={-135}
        endAngle={135}>
        <GaugeIndicator>
          <GaugeTrack />
          <GaugeRange className={colorClass} />
        </GaugeIndicator>
        <GaugeValueText className={cn('text-2xl font-bold', colorClass)}>
          {value !== null ? `${value}%` : '--'}
        </GaugeValueText>
        <GaugeLabel>Точность</GaugeLabel>
      </Gauge>

      <div
        className={cn(
          'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold',
          value === null
            ? 'bg-muted text-muted-foreground'
            : isPassed
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
              : 'bg-destructive/10 text-destructive'
        )}>
        {value === null ? (
          <>Ожидание</>
        ) : isPassed ? (
          <>
            <CheckCircle2 className="h-4 w-4" />
            Пройдено
          </>
        ) : (
          <>
            <XCircle className="h-4 w-4" />
            Не пройдено
          </>
        )}
      </div>

      <p className="text-muted-foreground text-xs">
        Цель: <span className="font-medium">{expectedAccuracy}%</span>
      </p>
    </div>
  );
};
