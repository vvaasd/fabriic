import { NextRequest, NextResponse } from 'next/server';
import { getAuthSessionFromRequest } from '@/entities/auth';
import type { ModuleProgress } from '@/entities/module';
import { upsertModuleTestProgress } from '@/entities/module/server';
import type { ApiResponse } from '@/shared/types';

export async function POST(request: NextRequest) {
  try {
    const payload = await getAuthSessionFromRequest(request);

    if (!payload) {
      return NextResponse.json<ApiResponse>(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { moduleId } = body;

    if (!moduleId || typeof moduleId !== 'number') {
      return NextResponse.json<ApiResponse>(
        { error: 'Bad Request: Missing moduleId' },
        { status: 400 }
      );
    }

    const progress = await upsertModuleTestProgress(
      payload.userId as string,
      moduleId,
      true
    );

    return NextResponse.json<ApiResponse<ModuleProgress>>({ data: progress });
  } catch (error) {
    console.error('Modules upsert-test POST error:', error);
    return NextResponse.json<ApiResponse>(
      { error: 'Ошибка сервера' },
      { status: 500 }
    );
  }
}
