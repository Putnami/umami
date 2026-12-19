import '@testing-library/jest-dom/vitest';
import { cleanup, configure } from '@testing-library/react';
import { afterEach, vi } from 'vitest';
import { resetTestNavigation } from './navigation';

configure({ testIdAttribute: 'data-test' });

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

Object.defineProperty(navigator, 'clipboard', {
  configurable: true,
  value: {
    readText: vi.fn(),
    writeText: vi.fn(),
  },
});

window.scrollTo = vi.fn();

class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

class IntersectionObserver {
  readonly root = null;
  readonly rootMargin = '';
  readonly scrollMargin = '';
  readonly thresholds = [];

  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

window.ResizeObserver = ResizeObserver;
window.IntersectionObserver = IntersectionObserver;

afterEach(() => {
  cleanup();
  resetTestNavigation();
  vi.restoreAllMocks();
});

// @putnami/application needs the Bun runtime and Vitest runs on Node. The route tests call the
// handler functions (`handleGET`, ...), not the endpoints, so the endpoint builder is stubbed.
vi.mock('@putnami/application', () => {
  class HttpResponse {
    constructor(
      readonly body?: unknown,
      readonly init?: { status?: number; headers?: unknown },
    ) {}
  }
  const endpoint = () => {
    const builder: any = new Proxy(
      {},
      { get: (_target, key) => (key === 'handle' ? (handler: unknown) => handler : () => builder) },
    );
    return builder;
  };
  return { endpoint, HttpResponse };
});

// @putnami/web needs the Bun runtime too. Components use its Link and router hooks; the tests
// drive navigation through the mocked `@/lib/next/navigation` (see ./navigation.ts).
vi.mock('@putnami/web', async () => {
  const React = await import('react');
  const Link = React.forwardRef<HTMLAnchorElement, any>(function Link({ to, ...props }, ref) {
    return React.createElement('a', { ref, href: to, ...props });
  });
  return {
    Link,
    useLocation: () => ({ pathname: window.location.pathname, search: window.location.search }),
    useNavigate: () => vi.fn(),
    useParams: () => ({}),
    useRevalidator: () => ({ revalidate: vi.fn() }),
    useSearchParams: () => [new URLSearchParams(window.location.search), vi.fn()],
  };
});
