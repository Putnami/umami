import { page, useParams } from '@putnami/web';
import { ComparePage } from '../../../../../lib/main/websites/[websiteId]/compare/ComparePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return <ComparePage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Compare',
};
