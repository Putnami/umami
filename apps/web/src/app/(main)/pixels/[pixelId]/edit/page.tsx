import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { PixelEditPage } from './PixelEditPage';

export default page().render(function () {
  const { pixelId } = useParams<{ pixelId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  return (
    <>
      <Title>Edit Pixel | Umami</Title>
      {exists && <PixelEditPage pixelId={pixelId} />}
    </>
  );
});
