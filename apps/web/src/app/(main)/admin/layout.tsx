import { layout, Outlet } from '@putnami/web';
import { AdminLayout } from '@/lib/main/admin/AdminLayout';

export default layout().render(function () {
  if (process.env.cloudMode) {
    return null;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
});
