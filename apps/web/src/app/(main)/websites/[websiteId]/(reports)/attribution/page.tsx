import { page, useParams, Title } from '@putnami/web';
import { AttributionPage } from './AttributionPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Attribution | Umami</Title>
      <AttributionPage websiteId={websiteId} />
    </>
  );
});
