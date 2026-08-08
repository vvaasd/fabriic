import path from 'path';

export const getModulesContentDir = () =>
  path.join(process.cwd(), 'content', 'modules');
