import { page, Title } from '@putnami/web';
import { TeamsPage } from './TeamsPage';

export default page().render(function () {
  return (
    <>
      <Title>Teams | Umami</Title>
      <TeamsPage />
    </>
  );
});
