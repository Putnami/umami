import { page, Title } from '@putnami/web';
import { ProfilePage } from './ProfilePage';

export default page().render(() => (
    <>
      <Title>Profile | Settings | Umami</Title>
      <ProfilePage />
    </>
  ));
