'use client';

import { useAuthState } from '../../hooks';
import { AuthViewProps } from './auth-view.types';

export const AuthView = ({
  children,
  fallback = null,
  skeleton = null,
}: AuthViewProps) => {
  const { isAuth, isLoading } = useAuthState();

  if (isLoading && isAuth === false) {
    return skeleton;
  }

  if (!isAuth) {
    return fallback;
  }

  return children;
};
