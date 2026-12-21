import { expect, test, vi } from 'vitest';
import { render, screen } from '@/test/render';

const routeError = vi.hoisted(() => ({ current: undefined as unknown }));

vi.mock('@putnami/web', async importOriginal => ({
  ...(await importOriginal<typeof import('@putnami/web')>()),
  useRouteError: () => routeError.current,
}));

import RouteError from './error';

// The Next.js error boundary received `error` and `reset`; the Putnami one reads the error with
// useRouteError() and retries with a reload.
test('renders a generic error state with a retry action and no internal details', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const reload = vi.fn();
  vi.stubGlobal('location', { ...window.location, reload });
  routeError.current = Object.assign(new Error('P2010: connection pool exhausted at db:5432'), {
    digest: '1234567890',
  });
  const Component = RouteError.component;

  const { user } = render(<Component />);

  expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong.');
  expect(screen.getByText('1234567890')).toBeInTheDocument();
  expect(screen.queryByText(/P2010/)).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Refresh' }));

  expect(reload).toHaveBeenCalledOnce();
  vi.unstubAllGlobals();
});
