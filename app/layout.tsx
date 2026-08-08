import type { Metadata } from 'next';
import { GlobalProvider } from '@/app/providers';
import { notoSans, ROUTER_PATHS } from '@/shared/const';
import {
  constructMetadata,
  JsonLd,
  globalJsonLd,
  SITE_NAME,
} from '@/shared/lib/seo';
import { cn } from '@/shared/lib/utils';
import type { DefaultProps } from '@/shared/types';
import '@/shared/styles/index.css';

export const metadata: Metadata = constructMetadata({
  title: {
    default: `Визуальный конструктор машинного обучения | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Визуальный конструктор машинного обучения с интерактивными модулями и практикой',
  ogImage: '',
  path: ROUTER_PATHS.HOME,
});

export default function RootLayout({ children }: DefaultProps) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={cn(notoSans.variable, 'flex min-h-screen flex-col')}>
        <GlobalProvider>
          <JsonLd data={globalJsonLd} />
          {children}
        </GlobalProvider>
      </body>
    </html>
  );
}
