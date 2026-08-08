import { GeneralLayout } from '@/app/layouts';
import type { DefaultProps } from '@/shared/types';

export default function ProfileLayout({ children }: DefaultProps) {
  return <GeneralLayout>{children}</GeneralLayout>;
}
