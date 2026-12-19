import { page, Title } from '@putnami/web';
import { AdminTeamsPage } from '../../../../lib/main/admin/teams/AdminTeamsPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Teams | Admin | Umami'}</Title>
    <AdminTeamsPage />
  </>
));
