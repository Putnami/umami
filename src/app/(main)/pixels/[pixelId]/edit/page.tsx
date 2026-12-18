import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { PixelEditPage } from './PixelEditPage';

function PageContent() {
  const { pixelId } = useParams();
  const { exists } = useLoaderData<{ exists: boolean }>();

  if (!exists) {
    return null;
  }

  return <PixelEditPage pixelId={pixelId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Edit Pixel | Umami</Title>
      <PageContent />
    </>
  );
});
