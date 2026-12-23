import { layout, Outlet, useParams } from '@putnami/web';
import { ShareProvider } from '@/app/share/ShareProvider';

export default layout().render(function ShareLayout() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <ShareProvider slug={slug}>
      <Outlet />
    </ShareProvider>
  );
});
