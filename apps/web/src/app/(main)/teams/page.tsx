import { page, Title } from '@putnami/web';
import { TeamsPage } from '../../../lib/main/teams/TeamsPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Teams | Umami'}</Title>
    <TeamsPage />
  </>
));
