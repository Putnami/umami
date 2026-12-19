import { page, useParams } from '@putnami/web';
import { ErrorsPage } from '../../../../../lib/main/websites/[websiteId]/errors/ErrorsPage';

export default page().render(function Page() {
  const { websiteId } = useParams<{ websiteId: string }>();
  return <ErrorsPage websiteId={websiteId} />;
});
export const metadata = { title: 'Errors' };
