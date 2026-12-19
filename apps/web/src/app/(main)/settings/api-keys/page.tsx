import { page } from '@putnami/web';
import { ApiKeysPage } from '../../../../lib/main/settings/api-keys/ApiKeysPage';

export default page().render(function () {
  return <ApiKeysPage />;
});

export const metadata = {
  title: 'API keys',
};
