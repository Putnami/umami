import { page } from '@putnami/web';
import { TeamsSettingsPage } from '../../../../lib/main/settings/teams/TeamsSettingsPage';

export default page().render(function () {
  return <TeamsSettingsPage />;
});

export const metadata = {
  title: 'Teams',
};
