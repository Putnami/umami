import { page, useParams, Title } from '@putnami/web';
import { UTMPage } from './UTMPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>UTM Parameters | Umami</Title>
      <UTMPage websiteId={websiteId} />
    </>
  );
});
