import { layout, Outlet, Title } from '@putnami/web';
import { Suspense } from 'react';
import { App } from './App';

export default layout().render(() => (
    <>
      <Title>Umami</Title>
      <Suspense>
        <App>
          <Outlet />
        </App>
      </Suspense>
    </>
  ));
