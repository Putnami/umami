import { page, useParams } from '@putnami/web';
import { TeamSettingsPage } from '../../../../../lib/main/settings/teams/[teamId]/TeamSettingsPage';

export default page().render(function () {
  const { teamId } = useParams<{ teamId: string }>();

  return <TeamSettingsPage teamId={teamId} />;
});

export const metadata = {
  title: 'Teams',
};
