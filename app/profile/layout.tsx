import { GeneralLayout } from '@/app/layouts';
import { ProtectedProvider } from '@/app/providers';
import type { DefaultProps } from '@/shared/types';

export default function ProfileLayout({ children }: DefaultProps) {
  return (
    <ProtectedProvider>
      <GeneralLayout>{children}</GeneralLayout>
    </ProtectedProvider>
  );
}
