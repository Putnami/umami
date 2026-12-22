import { page, Title } from '@putnami/web';
import { AdminSecurityPage } from './AdminSecurityPage';

export default page().render(() => (
    <>
      <Title>Security | Admin | Umami</Title>
      <AdminSecurityPage />
    </>
  ));
