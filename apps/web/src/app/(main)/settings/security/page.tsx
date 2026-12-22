import { page, Title } from '@putnami/web';
import { UserSecurityPage } from './UserSecurityPage';

export default page().render(function () {
  return (
    <>
      <Title>Security | Settings | Umami</Title>
      <UserSecurityPage />
    </>
  );
});
