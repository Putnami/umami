import { page, useParams, Title } from '@putnami/web';
import { BoardEditPage } from './BoardEditPage';

export default page().render(() => {
  const { boardId } = useParams<{ boardId: string }>();

  return (
    <>
      <Title>Edit Board | Umami</Title>
      <BoardEditPage boardId={boardId} />
    </>
  );
});
