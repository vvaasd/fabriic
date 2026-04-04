import {
  ArrowLeft,
  BookCheck,
  ChevronLeft,
  ChevronRight,
  Hammer,
} from 'lucide-react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { GeneralLayout } from '@/app/layouts';
import { getModuleNeighbors, MODULES } from '@/entities/module';
import { getModuleContentBySlug } from '@/entities/module/server';
import { ROUTER_PATHS } from '@/shared/const';
import { constructMetadata } from '@/shared/lib/seo';
import { ImageFigure } from '@/shared/ui';
import { Button } from '@/shared/ui/kit';

const mdxComponents = {
  ImageFigure,
};

type TheoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: TheoryPageProps): Promise<Metadata> {
  const { slug } = await params;

  const moduleData = MODULES.find((module) => module.slug === slug);

  return constructMetadata({
    title: moduleData?.title,
    description: moduleData?.description,
  });
}

export default async function TheoryPage({ params }: TheoryPageProps) {
  const { slug } = await params;

  const moduleContent = await getModuleContentBySlug(slug);
  const moduleData = MODULES.find((module) => module.slug === slug);

  if (!moduleContent || !moduleData) {
    notFound();
  }

  const { prev, next } = getModuleNeighbors(slug);

  return (
    <GeneralLayout>
      <main className="container-sm pt-6 pb-10">
        <Button
          asChild
          variant="link"
          className="text-muted-foreground mb-4 px-0">
          <Link href={ROUTER_PATHS.HOME + ROUTER_PATHS.MODULES}>
            <ArrowLeft />
            Назад к списку
          </Link>
        </Button>

        <h1 className="mb-6 text-3xl font-bold">{moduleData.title}</h1>

        <article className="prose prose-slate dark:prose-invert prose-headings:font-bold prose-a:text-blue-600 max-w-none">
          <MDXRemote source={moduleContent} components={mdxComponents} />
        </article>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex gap-4">
            <Button asChild size="lg">
              <Link
                href={ROUTER_PATHS.HOME + ROUTER_PATHS.MODULE_PRACTICE(slug)}>
                <BookCheck />
                Пройти тест
              </Link>
            </Button>
            <Button asChild size="lg">
              <Link
                href={ROUTER_PATHS.HOME + ROUTER_PATHS.MODULE_PRACTICE(slug)}>
                <Hammer />К практике
              </Link>
            </Button>
          </div>
          <div className="flex gap-4">
            {prev?.slug ? (
              <Button asChild variant="outline">
                <Link href={ROUTER_PATHS.HOME + ROUTER_PATHS.MODULE(prev.slug)}>
                  <ChevronLeft />
                  {prev.title}
                </Link>
              </Button>
            ) : (
              <div />
            )}
            {next?.slug && (
              <Button asChild variant="outline">
                <Link href={ROUTER_PATHS.HOME + ROUTER_PATHS.MODULE(next.slug)}>
                  {next.title}
                  <ChevronRight />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </main>
    </GeneralLayout>
  );
}
