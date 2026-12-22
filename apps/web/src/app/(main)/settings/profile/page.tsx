import { page, Title } from '@putnami/web';
import { ProfilePage } from './ProfilePage';

export default page().render(function () {
  return (
    <>
      <Title>Profile | Settings | Umami</Title>
      <ProfilePage />
    </>
  );
});
