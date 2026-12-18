import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { LinkEditPage } from './LinkEditPage';

function PageContent() {
  const { linkId } = useParams();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <LinkEditPage linkId={linkId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Edit Link | Umami</Title>
      <PageContent />
    </>
  );
});
