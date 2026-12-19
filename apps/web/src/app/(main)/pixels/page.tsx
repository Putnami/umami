import { page, Title } from '@putnami/web';
import { PixelsPage } from '../../../lib/main/pixels/PixelsPage';

// The title of the former `metadata` export, in the template of the Next.js layout.
export default page().render(() => (
  <>
    <Title>{'Pixels | Umami'}</Title>
    <PixelsPage />
  </>
));
