import type { LayerVariant, MLConfig } from '@/shared/types';

export type TheoryConfig = {
  tags: string[];
  coverImage?: string;
  durationMin: number;
  mdSrc: string;
};

export type PracticeConfig = {
  inputLabel: string;
  outputLabel: string;
  task: string;

  constraints: {
    maxNodes: number;
    allowedLayers: LayerVariant[];
  };

  validation: {
    minLayers: number;
    requiredLayers: LayerVariant[];
    expectedAccuracy: number;
  };

  hint?: string;
  mlConfig: MLConfig;
};

export type Module = {
  id: number;
  slug: string;
  title: string;
  description: string;
  theory: TheoryConfig;
  practice: PracticeConfig;
};
