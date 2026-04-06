'use client';

import { UserCard, UserModules } from './ui';

export const UserStats = () => {
  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-card text-card-foreground overflow-hidden rounded-xl border shadow-sm">
        <div className="flex flex-col gap-8 p-6 md:flex-row md:gap-12 md:p-8">
          <div className="md:w-1/3">
            <UserCard />
          </div>
          <div className="flex-1">
            <UserModules />
          </div>
        </div>
      </div>
    </div>
  );
};
