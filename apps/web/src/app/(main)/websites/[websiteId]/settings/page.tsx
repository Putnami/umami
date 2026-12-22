import { page, useParams, Title } from '@putnami/web';
import { SettingsPage } from './SettingsPage';

export default page().render(function () {
  const { websiteId } = useParams<{ websiteId: string }>();

  return (
    <>
      <Title>Settings | Umami</Title>
      <SettingsPage websiteId={websiteId} />
    </>
  );
});
