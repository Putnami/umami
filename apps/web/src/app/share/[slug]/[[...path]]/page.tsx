import { page, Title } from '@putnami/web';
import { SharePage } from './SharePage';

export default page().render(function () {
  return (
    <>
      <Title>Umami</Title>
      <SharePage />
    </>
  );
});
