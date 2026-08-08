'use client';

import { ChevronDown, Cpu } from 'lucide-react';
import Link from 'next/link';
import { ROUTER_PATHS } from '@/shared/const';
import { Button } from '@/shared/ui/kit';
import { HeroDemoSandbox } from './hero-demo-sandbox';

export const HeroSection = () => {
  return (
    <section className="relative flex w-full items-center overflow-hidden">
      {/* Subtle background glow */}
      <div
        aria-hidden
        className="from-primary/8 pointer-events-none absolute inset-0 bg-linear-to-br via-transparent to-transparent"
      />

      <div className="relative z-10 container grid grid-cols-1 items-center gap-8 py-30 lg:grid-cols-2 lg:gap-12">
        {/* ── Left: Content ── */}
        <div className="flex flex-col gap-8">
          {/* eyebrow badge */}
          <div className="border-border/60 bg-muted text-muted-foreground inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
            <Cpu className="text-primary h-3.5 w-3.5" />
            <span>Интерактивная ML-платформа</span>
          </div>

          {/* Heading */}
          <h1 className="text-foreground text-4xl leading-[1.08] font-bold tracking-tight lg:text-5xl xl:text-6xl">
            Собирай нейросети{' '}
            <span className="text-primary">как&nbsp;конструктор.</span>
            <br />
            <span className="text-muted-foreground text-2xl font-semibold lg:text-4xl xl:text-5xl">
              Без&nbsp;единой&nbsp;строчки&nbsp;кода.
            </span>
          </h1>

          {/* Description */}
          <p className="text-muted-foreground max-w-md text-base leading-relaxed lg:text-lg">
            Интерактивная образовательная платформа. Изучай машинное обучение от
            первого нейрона до компьютерного зрения прямо в браузере.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href={ROUTER_PATHS.HOME + ROUTER_PATHS.MODULES}>
                Начать обучение
              </Link>
            </Button>

            <Button variant="outline" size="lg" asChild>
              <a href="#how-it-works" className="flex items-center gap-2">
                Как это работает
                <ChevronDown className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        {/* ── Right: Demo Sandbox ── */}
        <div className="relative h-[420px] w-full lg:h-[500px]">
          <HeroDemoSandbox />
        </div>
      </div>
    </section>
  );
};
