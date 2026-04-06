import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BuildNetworkLayout } from '@/app/layouts';
import { BuildFlow, BuildSidebar, TrainDrawer } from '@/widgets/build-network';
import { BuildNetworkProvider } from '@/features/build-network';
import { MODULES } from '@/entities/module';
import { constructMetadata } from '@/shared/lib/seo';
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  Toaster,
} from '@/shared/ui/kit';

type PracticePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PracticePageProps): Promise<Metadata> {
  const { slug } = await params;

  const moduleData = MODULES.find((module) => module.slug === slug);

  return constructMetadata({
    title: `Практика: ${moduleData?.title}`,
    description: `Практика: ${moduleData?.practice.task}`,
  });
}

export default async function PracticePage({ params }: PracticePageProps) {
  const { slug } = await params;

  const moduleData = MODULES.find((module) => module.slug === slug);

  if (!moduleData) {
    notFound();
  }

  return (
    <BuildNetworkLayout>
      <Toaster />
      <BuildNetworkProvider moduleData={moduleData}>
        <SidebarProvider defaultOpen className="relative">
          <Sidebar>
            <BuildSidebar />
            <SidebarTrigger className="absolute top-2 -right-8" />
          </Sidebar>
          <div style={{ height: '100vh', width: '100vw' }}>
            <BuildFlow />
            <TrainDrawer />
          </div>
        </SidebarProvider>
      </BuildNetworkProvider>
    </BuildNetworkLayout>
  );
}
