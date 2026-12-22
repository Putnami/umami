import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { LinkEditPage } from './LinkEditPage';

export default page().render(function () {
  const { linkId } = useParams<{ linkId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  return (
    <>
      <Title>Edit Link | Umami</Title>
      {exists && <LinkEditPage linkId={linkId} />}
    </>
  );
});
