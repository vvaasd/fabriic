'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import type { TrainEpoch } from '@/shared/types';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/shared/ui/kit';
import {
  CHART_CONFIG,
  ACCURACY_COLOR,
  VAL_ACCURACY_COLOR,
  EXPECTED_COLOR,
} from './training-progress-chart.const';

type TrainingProgressChartProps = {
  epochs: TrainEpoch[];
  expectedAccuracy: number;
};

export const TrainingProgressChart = ({
  epochs,
  expectedAccuracy,
}: TrainingProgressChartProps) => {
  const data = epochs.map((e) => ({
    epoch: e.index,
    accuracy: e.accuracy,
    validationAccuracy: e.validationAccuracy,
  }));

  const expectedPct = expectedAccuracy;

  if (data.length === 0) {
    return (
      <div className="bg-muted/30 flex h-[360px] items-center justify-center rounded-lg">
        <p className="text-muted-foreground text-sm">
          Ожидание данных обучения…
        </p>
      </div>
    );
  }

  return (
    <ChartContainer
      config={CHART_CONFIG}
      className="h-[360px] w-full"
      initialDimension={{ width: 400, height: 360 }}>
      <LineChart
        data={data}
        margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" />
        <XAxis
          dataKey="epoch"
          tick={{ fontSize: 10 }}
          tickLine={false}
          axisLine={false}
          label={{
            value: 'Эпоха',
            position: 'insideBottomRight',
            offset: -4,
            fontSize: 10,
          }}
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fontSize: 10 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => `${v}%`}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value) => [`${value}%`]}
              indicator="line"
            />
          }
        />
        <ChartLegend content={<ChartLegendContent />} />
        <ReferenceLine
          y={expectedPct}
          stroke={EXPECTED_COLOR}
          strokeDasharray="6 3"
          strokeWidth={2}
          label={{
            value: `Цель ${expectedPct}%`,
            position: 'insideTopRight',
            fontSize: 10,
            fill: EXPECTED_COLOR,
          }}
        />
        <Line
          type="linear"
          dataKey="accuracy"
          stroke={ACCURACY_COLOR}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
        <Line
          type="linear"
          dataKey="validationAccuracy"
          stroke={VAL_ACCURACY_COLOR}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ChartContainer>
  );
};
