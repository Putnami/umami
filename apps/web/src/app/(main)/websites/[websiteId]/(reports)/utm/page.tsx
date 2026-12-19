import { page, useParams, Title } from '@putnami/web';
import { UTMPage } from '../../../../../../lib/main/websites/[websiteId]/reports/utm/UTMPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <UTMPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'UTM Parameters | Umami'}</Title>
    <PageContent />
  </>
));
