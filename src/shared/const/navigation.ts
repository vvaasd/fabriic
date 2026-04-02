import { joinPaths } from '../lib/utils';

export const ROUTER_PATHS = {
  HOME: '/',
  LOGIN: 'login',
  REGISTER: 'register',
  PROFILE: 'profile',
  MODULES: 'modules',
  PRACTICE: 'practice',
  MODULE: (slug: string) => joinPaths(ROUTER_PATHS.MODULES, slug),
  MODULE_PRACTICE: (slug: string) =>
    joinPaths(ROUTER_PATHS.MODULES, slug, ROUTER_PATHS.PRACTICE),
} as const;

export const PRIVATE_ROUTER_PATHS = [ROUTER_PATHS.PROFILE] as const;

export const NAV_LINKS = [
  { label: 'Главная', href: ROUTER_PATHS.HOME },
  { label: 'Модули', href: ROUTER_PATHS.HOME + ROUTER_PATHS.MODULES },
  { label: 'Практика', href: ROUTER_PATHS.HOME + ROUTER_PATHS.PRACTICE },
] as const;
