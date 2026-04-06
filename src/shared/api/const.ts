import { SITE_URL } from '../const';
import { joinPaths } from '../lib/utils';

const API_PREFIX = 'api';
const API_VERSION = 'v1';

export const API_ROOT_PATH = joinPaths(API_PREFIX, API_VERSION);

export const API_URL = joinPaths(SITE_URL, API_ROOT_PATH);

const API_SEGMENTS = {
  AUTH: 'auth',
  USER: 'user',
  MODULES: 'modules',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: joinPaths(API_SEGMENTS.AUTH, 'login'),
    REGISTER: joinPaths(API_SEGMENTS.AUTH, 'register'),
    LOGOUT: joinPaths(API_SEGMENTS.AUTH, 'logout'),
    REFRESH: joinPaths(API_SEGMENTS.AUTH, 'refresh'),
  },
  USER: {
    ME: joinPaths(API_SEGMENTS.USER, 'me'),
    PROFILE: joinPaths(API_SEGMENTS.USER, 'profile'),
  },
  MODULES_PROGRESS: {
    ALL: API_SEGMENTS.MODULES,
    UPSERT_TEST: joinPaths(API_SEGMENTS.MODULES, 'upsert-test'),
    UPSERT_PRACTICE: joinPaths(API_SEGMENTS.MODULES, 'upsert-practice'),
  },
} as const;
