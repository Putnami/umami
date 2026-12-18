import { page, Title } from '@putnami/web';
import { PixelsPage } from './PixelsPage';

function PageContent() {
  return <PixelsPage />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Pixels | Umami</Title>
      <PageContent />
    </>
  );
});
