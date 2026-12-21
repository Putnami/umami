import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { Suspense } from 'react';
import { SSOPage } from './SSOPage';

export default page().render(
  withTitle('Umami', () => (
    <Suspense>
      <SSOPage />
    </Suspense>
  )),
);
