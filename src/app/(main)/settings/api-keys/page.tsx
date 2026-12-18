import { page, Title } from '@putnami/web';
import { ApiKeysPage } from './ApiKeysPage';

function PageContent() {
  return <ApiKeysPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>API keys | Settings | Umami</Title>
      <PageContent />
    </>
  );
});
