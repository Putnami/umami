import { useContext } from 'react';
import { LinkContext } from '@/lib/main/links/LinkProvider';

export function useLink() {
  return useContext(LinkContext);
}
