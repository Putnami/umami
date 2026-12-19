import { page, Title } from '@putnami/web';
import { TeamsSettingsPage } from '../../../../lib/main/settings/teams/TeamsSettingsPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Teams | Settings | Umami'}</Title>
    <TeamsSettingsPage />
  </>
));
