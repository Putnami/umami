import { useContext } from 'react';
import { ShareContext } from '@/lib/share/ShareProvider';

export function useShare() {
  return useContext(ShareContext);
}
