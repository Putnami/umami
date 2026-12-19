import { page, Title } from '@putnami/web';
import { UserSecurityPage } from '../../../../lib/main/settings/security/UserSecurityPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Security | Settings | Umami'}</Title>
    <UserSecurityPage />
  </>
));
