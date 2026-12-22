import { page, useParams, Title } from '@putnami/web';
import { BoardViewPage } from './BoardViewPage';

export default page().render(() => {
  const { boardId } = useParams<{ boardId: string }>();

  return (
    <>
      <Title>Board | Umami</Title>
      <BoardViewPage boardId={boardId} />
    </>
  );
});
