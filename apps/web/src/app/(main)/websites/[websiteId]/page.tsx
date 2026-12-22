import { page, useParams, Title } from '@putnami/web';
import { WebsitePage } from './WebsitePage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Websites | Umami</Title>
      <WebsitePage websiteId={websiteId} />
    </>
  );
});
