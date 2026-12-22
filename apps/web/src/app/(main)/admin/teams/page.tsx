import { page, Title } from '@putnami/web';
import { AdminTeamsPage } from './AdminTeamsPage';

export default page().render(function () {
  return (
    <>
      <Title>Teams | Admin | Umami</Title>
      <AdminTeamsPage />
    </>
  );
});
