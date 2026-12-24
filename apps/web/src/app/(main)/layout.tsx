import { layout, Outlet } from '@putnami/web';
import { Suspense } from 'react';
import { withTitle } from '@/lib/page-title';
import { App } from './App';

export default layout().render(
  withTitle('Umami', () => (
      <Suspense>
        <App>
          <Outlet />
        </App>
      </Suspense>
    )),
);
