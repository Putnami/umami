import { useContext } from 'react';
import { WebsiteContext } from '@/lib/main/websites/WebsiteProvider';

export function useWebsite() {
  return useContext(WebsiteContext);
}
