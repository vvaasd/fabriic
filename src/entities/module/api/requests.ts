export type UpsertPracticeRequest = {
  moduleId: number;
  practiceScore: number;
};

export type UpsertTestRequest = {
  moduleId: number;
  testPassed: boolean;
};
