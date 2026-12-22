import { page, Title } from '@putnami/web';
import { TeamsSettingsPage } from './TeamsSettingsPage';

export default page().render(() => (
    <>
      <Title>Teams | Settings | Umami</Title>
      <TeamsSettingsPage />
    </>
  ));
