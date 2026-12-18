import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { PixelPage } from './PixelPage';

function PageContent() {
  const { pixelId } = useParams();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <PixelPage pixelId={pixelId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Pixel | Umami</Title>
      <PageContent />
    </>
  );
});
