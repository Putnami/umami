import { page, useLoaderData, useParams, Title } from '@putnami/web';
import { LinkEditPage } from '@/lib/main/links/[linkId]/edit/LinkEditPage';

function PageContent() {
  const { linkId } = useParams<{ linkId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <LinkEditPage linkId={linkId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Edit Link | Umami'}</Title>
    <PageContent />
  </>
));
