import { page, useParams, Title } from '@putnami/web';
import { BreakdownPage } from './BreakdownPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Insights | Umami</Title>
      <BreakdownPage websiteId={websiteId} />
    </>
  );
});
