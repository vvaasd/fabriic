import { prisma } from '@/shared/lib/db';
import type { ModuleProgress } from '../../types';

export const getUserModulesProgress = async (
  userId: string
): Promise<ModuleProgress[]> => {
  return await prisma.moduleProgress.findMany({
    where: { userId },
  });
};

export const upsertModuleTestProgress = async (
  userId: string,
  moduleId: number,
  testPassed: boolean
): Promise<ModuleProgress> => {
  return await prisma.moduleProgress.upsert({
    where: {
      userId_moduleId: {
        userId,
        moduleId,
      },
    },
    update: {
      testPassed,
    },
    create: {
      userId,
      moduleId,
      testPassed,
    },
  });
};

export const upsertModulePracticeScore = async (
  userId: string,
  moduleId: number,
  practiceScore: number
): Promise<ModuleProgress> => {
  return await prisma.moduleProgress.upsert({
    where: {
      userId_moduleId: {
        userId,
        moduleId,
      },
    },
    update: {
      practiceScore,
    },
    create: {
      userId,
      moduleId,
      practiceScore,
    },
  });
};
