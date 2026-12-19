import { page, useLoaderData, useParams } from '@putnami/web';
import { TestConsolePage } from '@/lib/main/console/[websiteId]/TestConsolePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();
  const { enabled } = useLoaderData<{ enabled: boolean }>();

  if (!enabled) {
    return null;
  }

  return <TestConsolePage websiteId={websiteId} />;
});

export const metadata = {
  title: 'Test Console',
};
