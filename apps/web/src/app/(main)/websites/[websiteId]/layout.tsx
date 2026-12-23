import { layout, Outlet, useLoaderData, useParams } from '@putnami/web';
import { WebsiteLayout } from '@/app/(main)/websites/[websiteId]/WebsiteLayout';

// The @modal slot of the Next.js layout (intercepted session and replay routes) has no
// counterpart: those URLs render their full pages.
export default layout().render(function WebsiteIdLayout() {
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
