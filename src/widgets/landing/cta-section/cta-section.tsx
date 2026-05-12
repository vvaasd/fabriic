import Link from 'next/link';
import { ROUTER_PATHS } from '@/shared/const';
import { Button } from '@/shared/ui/kit';
import { UnivertechpredLogo } from '@/shared/assets/svg';

export const CtaSection = () => {
  return (
    <section className="w-full py-16">
      <div className="container">
        <div className="bg-primary relative mx-auto max-w-3xl overflow-hidden rounded-2xl px-8 pt-16 pb-8 text-center">
          {/* Decorative radial glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, white 0%, transparent 70%)',
            }}
          />

          <p className="text-primary-foreground/70 relative mb-3 text-sm font-semibold tracking-widest uppercase">
            Готов начать?
          </p>
          <h2 className="text-primary-foreground relative mb-4 text-3xl font-bold tracking-tight lg:text-4xl">
            Хватит читать — пора обучить
            <br />
            свою первую сеть.
          </h2>
          <p className="text-primary-foreground/75 relative mx-auto mb-8 max-w-md text-base">
            Это займёт меньше десяти минут. Без регистрации, без установки, без
            кода.
          </p>

          <Button
            size="lg"
            variant="secondary"
            className="relative h-12 px-8 text-base font-semibold"
            asChild>
            <Link href={ROUTER_PATHS.HOME + ROUTER_PATHS.MODULES}>Начать</Link>
          </Button>
          <UnivertechpredLogo className="text-background mx-auto mt-4 h-32 w-auto shrink-0" />
        </div>
      </div>
    </section>
  );
};
