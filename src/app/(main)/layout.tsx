import { layout, Outlet } from '@putnami/web';
import { Suspense } from 'react';
import { App } from './App';

export default layout().render(function MainLayout() {
  return (
    <Suspense>
      <App>
        <Outlet />
      </App>
    </Suspense>
  );
});
