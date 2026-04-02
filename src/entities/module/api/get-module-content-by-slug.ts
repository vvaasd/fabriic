import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { cache } from 'react';
import { getModulesContentDir } from '../lib';

export const getModuleContentBySlug = cache(async (slug: string) => {
  const contentDir = getModulesContentDir();
  const filePath = path.join(contentDir, `${slug}.mdx`);

  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');

    const { content } = matter(fileContent);

    return content;
  } catch {
    return null;
  }
});
