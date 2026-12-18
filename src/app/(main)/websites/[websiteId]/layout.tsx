import { layout, Outlet, useLoaderData, useParams } from '@putnami/web';
import { WebsiteLayout } from '@/app/(main)/websites/[websiteId]/WebsiteLayout';

export default layout().render(function WebsiteLayoutRoute() {
  const { websiteId } = useParams();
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
