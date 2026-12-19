import { layout, Outlet, useParams } from '@putnami/web';
import { ShareProvider } from '@/lib/share/ShareProvider';

export default layout().render(function () {
  const { slug } = useParams<{ slug: string }>();

  return (
    <ShareProvider slug={slug}>
      <Outlet />
    </ShareProvider>
  );
});
