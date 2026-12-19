import { page, useParams } from '@putnami/web';
import { UTMPage } from '../../../../../../lib/main/websites/[websiteId]/reports/utm/UTMPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <UTMPage websiteId={websiteId} />;
});

export const metadata = {
  title: 'UTM Parameters',
};
