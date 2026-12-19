import { useContext } from 'react';
import { TeamContext } from '@/lib/main/teams/TeamProvider';

export function useTeam() {
  return useContext(TeamContext);
}
