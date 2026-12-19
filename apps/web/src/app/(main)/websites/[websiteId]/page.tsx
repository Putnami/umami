import { page, useParams } from '@putnami/web';
import { WebsitePage } from '../../../../lib/main/websites/[websiteId]/WebsitePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <WebsitePage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Websites',
};
