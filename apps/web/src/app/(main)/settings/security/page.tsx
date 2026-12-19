import { page } from '@putnami/web';
import { UserSecurityPage } from '../../../../lib/main/settings/security/UserSecurityPage';

export default page().render(function () {
  return <UserSecurityPage />;
});

export const metadata = {
  title: 'Security',
};
