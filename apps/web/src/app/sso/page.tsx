import { page, Title } from '@putnami/web';
import { Suspense } from 'react';
import { SSOPage } from './SSOPage';

export default page().render(function () {
  return (
    <>
      <Title>Umami</Title>
      <Suspense>
      <SSOPage />
    </Suspense>
    </>
  );
});
