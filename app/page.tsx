import { GeneralLayout } from '@/app/layouts';
import { LenisProvider } from '@/app/providers';
import {
  HeroSection,
  HowItWorksSection,
  AudienceSection,
  CtaSection,
  ProblemSection,
} from '@/widgets/landing';

export default function Home() {
  return (
    <LenisProvider>
      <GeneralLayout>
        <main>
          <HeroSection />
          <ProblemSection />
          <HowItWorksSection />
          <AudienceSection />
          <CtaSection />
        </main>
      </GeneralLayout>
    </LenisProvider>
  );
}
