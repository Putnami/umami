'use client';
import {
  useLocation,
  useNavigate,
  useParams as useRouteParams,
  useSearchParams as useRouteSearchParams,
} from '@putnami/web';
import { useMemo } from 'react';

/**
 * The navigation hooks the app used from next/navigation, on the router of @putnami/web.
 */
export function useRouter() {
  const navigate = useNavigate();

  return useMemo(
    () => ({
      // The options of next/navigation (`scroll`) have no counterpart; they are ignored.
      push: (href: string, _options?: { scroll?: boolean }) => navigate(href),
      replace: (href: string, _options?: { scroll?: boolean }) => navigate(href, { replace: true }),
      back: () => window.history.back(),
      forward: () => window.history.forward(),
      refresh: () =>
        navigate(`${window.location.pathname}${window.location.search}`, { replace: true }),
      prefetch: (_href: string) => undefined,
    }),
    [navigate],
  );
}

export function usePathname(): string {
  return useLocation().pathname;
}

export function useSearchParams(): URLSearchParams {
  return useRouteSearchParams()[0];
}

export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  return useRouteParams() as T;
}
