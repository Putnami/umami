import { page } from '@putnami/web';
import { AdminTeamsPage } from '../../../../lib/main/admin/teams/AdminTeamsPage';

export default page().render(function () {
  return <AdminTeamsPage />;
});
export const metadata = {
  title: 'Teams',
};
