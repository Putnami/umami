import { page, Title } from '@putnami/web';
import { UsersPage } from './UsersPage';

export default page().render(() => (
    <>
      <Title>Users | Admin | Umami</Title>
      <UsersPage />
    </>
  ));
