import { UserStats } from '@/widgets/user-stats';
import { constructMetadata } from '@/shared/lib/seo';

export const metadata = constructMetadata({
  title: 'Профиль',
  description:
    'Отслеживай свой прогресс в изучении искусственного интеллекта. История пройденных модулей, баллы за практику и управление аккаунтом на ФабрИИк.',
});

export default function ProfilePage() {
  return (
    <main className="container flex-1 py-10">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">Мой профиль</h1>
      <UserStats />
    </main>
  );
}
