import { page, Title } from '@putnami/web';
import { PixelsPage } from './PixelsPage';

export default page().render(() => (
    <>
      <Title>Pixels | Umami</Title>
      <PixelsPage />
    </>
  ));
