import { page, Title } from '@putnami/web';
import { Suspense } from 'react';
import { SSOPage } from './SSOPage';

export default page().render(() => (
    <>
      <Title>Umami</Title>
      <Suspense>
        <SSOPage />
      </Suspense>
    </>
  ));
