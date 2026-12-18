import { page, Title } from '@putnami/web';
import { Suspense } from 'react';
import { SSOPage } from './SSOPage';

function PageContent() {
  return (
    <Suspense>
      <SSOPage />
    </Suspense>
  );
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Umami</Title>
      <PageContent />
    </>
  );
});
