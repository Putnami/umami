import { layout, Outlet, Title } from '@putnami/web';
import { AdminLayout } from './AdminLayout';

export default layout().render(() => {
  if (process.env.cloudMode) {
    return null;
  }

  return (
    <>
      <Title>Admin | Umami</Title>
      <AdminLayout>
        <Outlet />
      </AdminLayout>
    </>
  );
});
