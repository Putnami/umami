import { page } from '@putnami/web';
import { UserSecurityPage } from '../../../../lib/main/settings/security/UserSecurityPage';

export default page().render(() => <UserSecurityPage />);

export const metadata = {
  title: 'Security',
};
