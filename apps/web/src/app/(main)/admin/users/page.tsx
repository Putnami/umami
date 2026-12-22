import { page, Title } from '@putnami/web';
import { UsersPage } from './UsersPage';

export default page().render(function () {
  return (
    <>
      <Title>Users | Admin | Umami</Title>
      <UsersPage />
    </>
  );
});
