import { page, Title } from '@putnami/web';
import { ApiKeysPage } from '../../../../lib/main/settings/api-keys/ApiKeysPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'API keys | Settings | Umami'}</Title>
    <ApiKeysPage />
  </>
));
