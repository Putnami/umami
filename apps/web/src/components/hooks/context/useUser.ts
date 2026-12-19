import { useContext } from 'react';
import { UserContext } from '@/lib/main/admin/users/[userId]/UserProvider';

export function useUser() {
  return useContext(UserContext);
}
