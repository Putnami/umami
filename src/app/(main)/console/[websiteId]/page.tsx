import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { TestConsolePage } from './TestConsolePage';

function PageContent() {
  const { websiteId } = useParams();

  const { enabled } = useLoaderData<{ enabled: boolean }>();

  if (!enabled) {
    return null;
  }

  return <TestConsolePage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Test Console | Umami</Title>
      <PageContent />
    </>
  );
});
