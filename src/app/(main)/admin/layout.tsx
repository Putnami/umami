import { layout, Outlet } from '@putnami/web';
import { clientEnv } from '@/lib/client-env';
import { AdminLayout } from './AdminLayout';

export default layout().render(function AdminLayoutRoute() {
  if (clientEnv.cloudMode) {
    return null;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
});
