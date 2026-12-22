import { page, Title } from '@putnami/web';
import { SharePage } from './SharePage';

export default page().render(() => (
    <>
      <Title>Umami</Title>
      <SharePage />
    </>
  ));
