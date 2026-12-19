import { page } from '@putnami/web';
import { DashboardEditPage } from '../../../../lib/main/dashboard/DashboardEditPage';

export default page().render(function () {
  return <DashboardEditPage />;
});

export const metadata = {
  title: 'Edit Dashboard',
};
