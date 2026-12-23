import { page } from '@putnami/web';
import { withTitle } from '@/lib/page-title';
import { LinksPage } from './LinksPage';

export default page().render(withTitle('Links | Umami', function () {
  return <LinksPage />;
}));

