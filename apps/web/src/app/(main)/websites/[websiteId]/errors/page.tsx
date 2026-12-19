import { page, useParams, Title } from '@putnami/web';
import { ErrorsPage } from '../../../../../lib/main/websites/[websiteId]/errors/ErrorsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();
  return <ErrorsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Errors | Umami'}</Title>
    <PageContent />
  </>
));
