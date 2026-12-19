import { page, useLoaderData, useParams, Title } from '@putnami/web';
import { TestConsolePage } from '@/lib/main/console/[websiteId]/TestConsolePage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();
  const { enabled } = useLoaderData<{ enabled: boolean }>();

  if (!enabled) {
    return null;
  }

  return <TestConsolePage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Test Console | Umami'}</Title>
    <PageContent />
  </>
));
