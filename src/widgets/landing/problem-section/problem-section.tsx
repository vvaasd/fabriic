'use client';

import { CodeIcon } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Badge,
} from '@/shared/ui/kit';
import { Code, CodeBlock, CodeHeader } from '@/shared/ui/kit/animate-ui';
import { CODE } from './problem-section.const';

export const ProblemSection = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const opacityPython = useTransform(
    scrollYProgress,
    [0, 0.1, 0.4, 1],
    [1, 1, 0, 0]
  );
  const scalePython = useTransform(
    scrollYProgress,
    [0, 0.1, 0.4, 1],
    [1, 1, 0.7, 0.7]
  );

  const opacityDense = useTransform(
    scrollYProgress,
    [0, 0.3, 0.9, 1],
    [0, 0, 1, 1]
  );
  const scaleDense = useTransform(
    scrollYProgress,
    [0, 0.3, 0.9, 1],
    [0.7, 0.7, 1, 1]
  );

  const pointerEventsPython = useTransform(opacityPython, (v) =>
    v < 0.5 ? 'none' : 'auto'
  );

  return (
    <section ref={containerRef} className="h-[200vh] w-full">
      <div className="sticky top-[calc(4rem+1px)] container h-[calc(100vh-4rem-1px)] py-8 text-center">
        <p className="text-primary mb-3 text-sm font-semibold tracking-widest uppercase">
          Смена парадигмы
        </p>
        <h2 className="text-foreground mb-6 text-3xl font-bold tracking-tight lg:text-4xl">
          Машинное обучение без барьеров
        </h2>

        <div className="relative">
          <motion.div
            className="mx-auto max-w-[720px]"
            style={{
              scale: scalePython,
              opacity: opacityPython,
              pointerEvents: pointerEventsPython,
            }}>
            <Code
              className="h-[calc(100vh-4rem-1px-184px-32px-32px)] w-full text-left"
              code={CODE}>
              <CodeHeader icon={CodeIcon}>python</CodeHeader>
              <CodeBlock
                lang="python"
                writing
                inView
                className="min-h-0 flex-1"
              />
            </Code>
          </motion.div>

          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              scale: scaleDense,
              opacity: opacityDense,
            }}>
            <Card className="w-[320px] px-2 py-6 shadow-sm">
              <CardHeader>
                <CardTitle className="text-left text-xl">
                  Сверточный&nbsp;слой&nbsp;(Conv2D)
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Badge variant="secondary" className="h-8 px-4 text-base">
                  <span className="text-muted-foreground">Фильтры:</span>
                  16
                </Badge>
                <Badge variant="secondary" className="h-8 px-4 text-base">
                  <span className="text-muted-foreground">Размер ядра:</span>3
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-base">
          Забудьте про синтаксические ошибки и ручной расчет размерностей
          тензоров. Мы превратили сотни строк сложного кода в наглядные
          визуальные компоненты.
        </p>
      </div>
    </section>
  );
};
