'use client';
import { Column } from '@umami/react-zen';
import { TeamsDataTable } from '@/lib/main/teams/TeamsDataTable';
import { TeamsHeader } from '@/lib/main/teams/TeamsHeader';
import { Panel } from '@/components/common/Panel';

export function TeamsSettingsPage() {
  return (
    <Column gap="6">
      <TeamsHeader />
      <Panel>
        <TeamsDataTable />
      </Panel>
    </Column>
  );
}
