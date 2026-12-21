import { withTitle } from '@/lib/page-title';
import { page } from '@putnami/web';
import { ApiKeysPage } from './ApiKeysPage';

export default page().render(withTitle('API keys | Settings | Umami', function () {
  return <ApiKeysPage />;
}));
