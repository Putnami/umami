import { layout, Outlet, useParams } from '@putnami/web';
import { ShareProvider } from '@/lib/share/ShareProvider';

export default layout().render(() => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <ShareProvider slug={slug}>
      <Outlet />
    </ShareProvider>
  );
});
