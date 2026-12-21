import { layout, Outlet } from '@putnami/web';
import { AdminLayout } from './AdminLayout';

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
