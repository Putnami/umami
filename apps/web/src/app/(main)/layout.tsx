import { layout, Outlet, Title } from '@putnami/web';
import { Suspense } from 'react';
import { App } from './App';

export default layout().render(function () {
  return (
    <>
      <Title>Umami</Title>
      <Suspense>
      <App><Outlet /></App>
    </Suspense>
    </>
  );
});
