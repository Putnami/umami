import { page, useParams, Title } from '@putnami/web';
import { BoardDesignPage } from '../BoardEditPage';

export default page().render(function () {
  const { boardId } = useParams<{ boardId: string }>();

  return (
    <>
      <Title>Design Board | Umami</Title>
      <BoardDesignPage boardId={boardId} />
    </>
  );
});
