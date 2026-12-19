import { page } from '@putnami/web';
import { DashboardViewPage } from '../../../lib/main/dashboard/DashboardViewPage';

export default page().render(function () {
  return <DashboardViewPage />;
});

export const metadata = {
  title: 'Dashboard',
};
