import { layout, Outlet, useLoaderData, useParams } from '@putnami/web';
import { WebsiteLayout } from '@/lib/main/websites/[websiteId]/WebsiteLayout';

export default layout().render(() => {
  const { websiteId } = useParams<{ websiteId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return (
    <WebsiteLayout websiteId={websiteId}>
      <Outlet />
    </WebsiteLayout>
  );
});
