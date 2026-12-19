import { page, Title } from '@putnami/web';
import { LinksPage } from '../../../lib/main/links/LinksPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Links | Umami'}</Title>
    <LinksPage />
  </>
));
