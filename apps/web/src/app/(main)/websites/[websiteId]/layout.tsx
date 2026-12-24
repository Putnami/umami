import { layout, Outlet, Title, useLoaderData, useParams } from '@putnami/web';
import { WebsiteLayout } from '@/app/(main)/websites/[websiteId]/WebsiteLayout';

// The @modal slot of Next.js (intercepted session and replay routes) has no
// counterpart: those URLs render their full pages, and the sessions page opens
// its modal from the `session` query parameter as before.
export default layout().render(function WebsiteIdLayout() {
  const { websiteId } = useParams<{ websiteId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return (
    <WebsiteLayout websiteId={websiteId}>
      <Title>Websites | Umami</Title>
      <Outlet />
    </WebsiteLayout>
  );
});
