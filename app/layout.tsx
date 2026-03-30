import type { Metadata } from 'next';
import { GlobalProvider } from '@/app/providers';
import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';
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
    default: `... | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: '...',
  ogImage: '',
  path: ROUTER_PATHS.HOME,
});

export default function RootLayout({ children }: DefaultProps) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={cn(notoSans.variable, 'flex min-h-screen flex-col')}>
        <GlobalProvider>
          <JsonLd data={globalJsonLd} />
          <Header />
          {children}
          <Footer />
        </GlobalProvider>
      </body>
    </html>
  );
}
