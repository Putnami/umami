import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { LinkPage } from './LinkPage';

export default page().render(function () {
  const { linkId } = useParams<{ linkId: string }>();
  const { exists } = useLoaderData<{ exists: boolean }>();

  return (
    <>
      <Title>Link | Umami</Title>
      {exists && <LinkPage linkId={linkId} />}
    </>
  );
});
