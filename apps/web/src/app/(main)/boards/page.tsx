import { page, Title } from '@putnami/web';
import { BoardsPage } from './BoardsPage';

export default page().render(() => (
    <>
      <Title>Boards | Umami</Title>
      <BoardsPage />
    </>
  ));
