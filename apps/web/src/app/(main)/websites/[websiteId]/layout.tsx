import { layout, Outlet, useLoaderData, useParams } from '@putnami/web';
import { WebsiteLayout } from '@/app/(main)/websites/[websiteId]/WebsiteLayout';

// The @modal slot of the Next.js app (intercepted session and replay routes) has no
// counterpart: a session or replay link opens its full page.
export default layout().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();
  const { found } = useLoaderData<{ found: boolean }>();

  if (!found) {
    return null;
  }

  return (
    <WebsiteLayout websiteId={websiteId}>
      <Outlet />
    </WebsiteLayout>
  );
});
