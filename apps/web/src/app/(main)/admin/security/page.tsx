import { page } from '@putnami/web';
import { AdminSecurityPage } from '../../../../lib/main/admin/security/AdminSecurityPage';

export default page().render(function () {
  return <AdminSecurityPage />;
});

export const metadata = {
  title: 'Security',
};
