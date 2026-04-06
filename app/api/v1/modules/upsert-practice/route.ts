import { NextRequest, NextResponse } from 'next/server';
import { getAuthSessionFromRequest } from '@/entities/auth';
import type { ModuleProgress, UpsertPracticeRequest } from '@/entities/module';
import { upsertModulePracticeScore } from '@/entities/module/server';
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

    const body: UpsertPracticeRequest = await request.json();
    const { moduleId, practiceScore } = body;

    if (
      !moduleId ||
      typeof moduleId !== 'number' ||
      typeof practiceScore !== 'number'
    ) {
      return NextResponse.json<ApiResponse>(
        { error: 'Bad Request: Missing moduleId or practiceScore' },
        { status: 400 }
      );
    }

    const progress = await upsertModulePracticeScore(
      payload.userId as string,
      moduleId,
      practiceScore
    );

    return NextResponse.json<ApiResponse<ModuleProgress>>({ data: progress });
  } catch (error) {
    console.error('Modules upsert-practice POST error:', error);
    return NextResponse.json<ApiResponse>(
      { error: 'Ошибка сервера' },
      { status: 500 }
    );
  }
}
