import { useContext } from 'react';
import { BoardContext, type BoardContextValue } from '@/lib/main/boards/BoardProvider';

export function useBoard(): BoardContextValue {
  return useContext(BoardContext);
}
