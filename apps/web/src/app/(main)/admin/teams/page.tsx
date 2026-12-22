import { page, Title } from '@putnami/web';
import { AdminTeamsPage } from './AdminTeamsPage';

export default page().render(() => (
    <>
      <Title>Teams | Admin | Umami</Title>
      <AdminTeamsPage />
    </>
  ));
