import { layout, Outlet } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { AdminLayout } from './AdminLayout';

export default layout().render(withTitle('Admin | Umami | Umami', function () {
  if (process.env.cloudMode) {
    return null;
  }

  return <AdminLayout><Outlet /></AdminLayout>;
}));

