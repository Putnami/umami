import { page, Title } from '@putnami/web';
import { PixelsPage } from './PixelsPage';

export default page().render(function () {
  return (
    <>
      <Title>Pixels | Umami</Title>
      <PixelsPage />
    </>
  );
});
