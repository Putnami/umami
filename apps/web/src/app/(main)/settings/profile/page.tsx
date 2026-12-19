import { page } from '@putnami/web';
import { ProfilePage } from '../../../../lib/main/settings/profile/ProfilePage';

export default page().render(() => <ProfilePage />);

export const metadata = {
  title: 'Profile',
};
