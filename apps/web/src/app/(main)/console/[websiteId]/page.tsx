import { page, Title, useLoaderData, useParams } from '@putnami/web';
import { TestConsolePage } from './TestConsolePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();
  const { enabled } = useLoaderData<{ enabled: boolean }>();

  return (
    <>
      <Title>Test Console | Umami</Title>
      {enabled && <TestConsolePage websiteId={websiteId} />}
    </>
  );
});
