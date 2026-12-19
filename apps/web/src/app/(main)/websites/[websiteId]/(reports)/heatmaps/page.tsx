import { page, useParams, Title } from '@putnami/web';
import { HeatmapsPage } from '../../../../../../lib/main/websites/[websiteId]/reports/heatmaps/HeatmapsPage';

function PageContent() {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <HeatmapsPage websiteId={websiteId} />;
}

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Heatmaps | Umami'}</Title>
    <PageContent />
  </>
));
