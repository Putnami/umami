import { page, Title } from '@putnami/web';
import { TeamsPage } from './TeamsPage';

export default page().render(() => (
    <>
      <Title>Teams | Umami</Title>
      <TeamsPage />
    </>
  ));
