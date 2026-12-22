import { page, Title } from '@putnami/web';
import { UserSecurityPage } from './UserSecurityPage';

export default page().render(() => (
    <>
      <Title>Security | Settings | Umami</Title>
      <UserSecurityPage />
    </>
  ));
