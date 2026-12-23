import { page } from '@putnami/web';
import { Suspense } from 'react';
import { SSOPage } from './SSOPage';

export default page().render(function () {
  return (
    <Suspense>
      <SSOPage />
    </Suspense>
  );
});
