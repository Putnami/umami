import { page, Title, useParams } from '@putnami/web';
import { BreakdownPage } from './BreakdownPage';

function PageContent() {
  const { websiteId } = useParams();

  return <BreakdownPage websiteId={websiteId} />;
}

export default page().render(function PageContentPage() {
  return (
    <>
      <Title>Insights | Umami</Title>
      <PageContent />
    </>
  );
});
