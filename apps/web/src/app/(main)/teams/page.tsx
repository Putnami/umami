import { page } from '@putnami/web';
import { TeamsPage } from '../../../lib/main/teams/TeamsPage';

export default page().render(() => <TeamsPage />);

export const metadata = {
  title: 'Teams',
};
