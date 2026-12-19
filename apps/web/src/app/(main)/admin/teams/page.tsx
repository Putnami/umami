import { page } from '@putnami/web';
import { AdminTeamsPage } from '../../../../lib/main/admin/teams/AdminTeamsPage';

export default page().render(() => <AdminTeamsPage />);
export const metadata = {
  title: 'Teams',
};
