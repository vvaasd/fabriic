import { MODULES } from '../config';

export type ModuleNeighbor = {
  slug: string;
  title: string;
} | null;

export const getModuleNeighbors = async (currentSlug: string) => {
  const currentIndex = MODULES.findIndex(
    (module) => module.slug === currentSlug
  );

  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  const getNeighborData = (index: number): ModuleNeighbor => {
    if (index < 0 || index >= MODULES.length) {
      return null;
    }

    const { slug, title } = MODULES[index];

    return { slug, title };
  };

  return {
    prev: getNeighborData(currentIndex - 1),
    next: getNeighborData(currentIndex + 1),
  };
};
