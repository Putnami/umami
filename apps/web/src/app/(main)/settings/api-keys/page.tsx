import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { ApiKeysPage } from './ApiKeysPage';

export default page().render(withTitle('API keys | Settings | Umami', function () {
  return <ApiKeysPage />;
}));

