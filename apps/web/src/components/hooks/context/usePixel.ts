import { useContext } from 'react';
import { PixelContext } from '@/lib/main/pixels/PixelProvider';

export function usePixel() {
  return useContext(PixelContext);
}
