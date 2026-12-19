'use client';
import { TeamSettings } from '@/lib/main/teams/[teamId]/TeamSettings';
import { TeamProvider } from '@/lib/main/teams/TeamProvider';

export function TeamSettingsPage({ teamId }: { teamId: string }) {
  return (
    <TeamProvider teamId={teamId}>
      <TeamSettings teamId={teamId} />
    </TeamProvider>
  );
}
