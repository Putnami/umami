import { page, Title } from '@putnami/web';
import { ProfilePage } from '../../../../lib/main/settings/profile/ProfilePage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Profile | Settings | Umami'}</Title>
    <ProfilePage />
  </>
));
