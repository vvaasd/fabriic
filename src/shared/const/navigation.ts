import { joinPaths } from '../lib/utils';

export const ROUTER_PATHS = {
  HOME: '/',
  LOGIN: 'login',
  REGISTER: 'register',
  PROFILE: 'profile',
  MODULES: 'modules',
  MODULE: (slug: string) => joinPaths(ROUTER_PATHS.MODULES, slug),
  MODULE_PRACTICE: (slug: string) =>
    joinPaths(ROUTER_PATHS.MODULES, slug, 'practice'),
} as const;

export const PRIVATE_ROUTER_PATHS = [
  ROUTER_PATHS.PROFILE,
  ROUTER_PATHS.MODULES,
] as const;

export const NAV_LINKS = [
  { label: 'Главная', href: ROUTER_PATHS.HOME },
  { label: 'Модули', href: ROUTER_PATHS.HOME + ROUTER_PATHS.MODULES },
] as const;
