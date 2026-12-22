import { page, useParams, Title } from '@putnami/web';
import { RetentionPage } from './RetentionPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Retention | Umami</Title>
      <RetentionPage websiteId={websiteId} />
    </>
  );
});
