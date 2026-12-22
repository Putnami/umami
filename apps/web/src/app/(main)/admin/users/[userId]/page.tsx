import { page, useParams, Title } from '@putnami/web';
import { UserPage } from './UserPage';

export default page().render(function () {
  const { userId } = useParams<{ userId: string }>();

  return (
    <>
      <Title>User | Admin | Umami</Title>
      <UserPage userId={userId} />
    </>
  );
});
