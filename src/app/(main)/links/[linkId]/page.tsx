import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { LinkPage } from './LinkPage';

function PageContent() {
  const { linkId } = useParams();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <LinkPage linkId={linkId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Link | Umami</Title>
      <PageContent />
    </>
  );
});
