import { page, Title } from '@putnami/web';
import { ApiKeysPage } from './ApiKeysPage';

export default page().render(function () {
  return (
    <>
      <Title>API keys | Settings | Umami</Title>
      <ApiKeysPage />
    </>
  );
});
