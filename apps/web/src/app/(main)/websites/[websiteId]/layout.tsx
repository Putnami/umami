import { layout, Outlet, Title, useLoaderData, useLocation, useParams } from '@putnami/web';
import { WebsiteLayout } from '@/app/(main)/websites/[websiteId]/WebsiteLayout';

// The @modal slot (intercepted session and replay routes) has no Putnami counterpart: a client
// navigation to a session or a replay renders its page.
export default layout().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();
  const { pathname } = useLocation();

  if (!exists) {
    return null;
  }

  // The Cloud-only pages called notFound() outside Cloud mode, which rendered the not-found UI
  // in place of this layout: they render it themselves, without the website header.
  if (!process.env.cloudMode && /\/(google-ads|search-console)$/.test(pathname)) {
    return <Outlet />;
  }

  return (
    <>
      <Title>Websites | Umami</Title>
      <WebsiteLayout websiteId={websiteId}>
        <Outlet />
      </WebsiteLayout>
    </>
  );
});
