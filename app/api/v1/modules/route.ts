import { NextRequest, NextResponse } from 'next/server';
import { getAuthSessionFromRequest } from '@/entities/auth';
import type { ModuleProgress } from '@/entities/module';
import { getUserModulesProgress } from '@/entities/module/server';
import type { ApiResponse } from '@/shared/types';

export async function GET(request: NextRequest) {
  try {
    const payload = await getAuthSessionFromRequest(request);

    if (!payload) {
      return NextResponse.json<ApiResponse>(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const progress = await getUserModulesProgress(payload.userId as string);

    return NextResponse.json<ApiResponse<ModuleProgress[]>>({ data: progress });
  } catch (error) {
    console.error('Modules GET error:', error);
    return NextResponse.json<ApiResponse>(
      { error: 'Ошибка сервера' },
      { status: 500 }
    );
  }
}
