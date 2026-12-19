import {
  useLocation,
  useNavigate,
  useParams as useRouteParams,
  useRevalidator,
} from '@putnami/web';
import { useMemo } from 'react';

/**
 * The parts of `next/navigation` the app uses, over the router of @putnami/web, so that call
 * sites change only their import path.
 */

export function useRouter() {
  const navigate = useNavigate();
  const revalidator = useRevalidator();

  return useMemo(
    () => ({
      push: (href: string, _options?: { scroll?: boolean }) => navigate(href),
      replace: (href: string, _options?: { scroll?: boolean }) => navigate(href, { replace: true }),
      back: () => window.history.back(),
      forward: () => window.history.forward(),
      refresh: () => revalidator.revalidate(),
      prefetch: (_href: string) => undefined,
    }),
    [navigate, revalidator],
  );
}

export function usePathname(): string {
  return useLocation().pathname;
}

export function useSearchParams(): URLSearchParams {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  return useRouteParams() as unknown as T;
}

/** `notFound()` of next/navigation: renders the not-found page. */
export function notFound(): never {
  throw new Response('Not Found', { status: 404 });
}

/** `redirect()` of next/navigation, for the render of a page. */
export function redirect(url: string): never {
  if (typeof window !== 'undefined') {
    window.location.replace(url);
  }
  throw new Response(null, { status: 307, headers: { Location: url } });
}
