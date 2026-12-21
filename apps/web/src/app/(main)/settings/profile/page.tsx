import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { ProfilePage } from './ProfilePage';

export default page().render(withTitle('Profile | Settings | Umami', function () {
  return <ProfilePage />;
}));
