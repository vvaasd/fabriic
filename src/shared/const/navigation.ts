export const ROUTER_PATHS = {
  HOME: '/',
  LOGIN: 'login',
  REGISTER: 'register',
  PROFILE: 'profile',
  EXERCISES: 'exercises',
  PRACTICE: 'practice',
} as const;

export const PRIVATE_ROUTER_PATHS = [ROUTER_PATHS.PROFILE] as const;

export const NAV_LINKS = [
  { label: 'Главная', href: ROUTER_PATHS.HOME },
  { label: 'Уроки', href: ROUTER_PATHS.HOME + ROUTER_PATHS.EXERCISES },
  { label: 'Практика', href: ROUTER_PATHS.HOME + ROUTER_PATHS.PRACTICE },
] as const;
