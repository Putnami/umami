import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { PixelPage } from './PixelPage';

export default page().render(function () {
  const { pixelId } = useParams<{ pixelId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  return (
    <>
      <Title>Pixel | Umami</Title>
      {exists && <PixelPage pixelId={pixelId} />}
    </>
  );
});
