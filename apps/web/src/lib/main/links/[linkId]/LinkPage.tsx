'use client';
import { Column, Grid } from '@umami/react-zen';
import { LinkControls } from '@/lib/main/links/[linkId]/LinkControls';
import { LinkHeader } from '@/lib/main/links/[linkId]/LinkHeader';
import { LinkMetricsBar } from '@/lib/main/links/[linkId]/LinkMetricsBar';
import { LinkPanels } from '@/lib/main/links/[linkId]/LinkPanels';
import { LinkProvider } from '@/lib/main/links/LinkProvider';
import { ExpandedViewModal } from '@/lib/main/websites/[websiteId]/ExpandedViewModal';
import { WebsiteChart } from '@/lib/main/websites/[websiteId]/WebsiteChart';
import { PageBody } from '@/components/common/PageBody';
import { Panel } from '@/components/common/Panel';

const excludedIds = ['path', 'fullPath', 'entry', 'exit', 'title', 'language', 'screen', 'event'];

export function LinkPage({
  linkId,
  showHeaderActions = true,
}: {
  linkId: string;
  showHeaderActions?: boolean;
}) {
  return (
    <LinkProvider linkId={linkId}>
      <Grid width="100%" height="100%">
        <Column margin="2">
          <PageBody gap>
            <LinkHeader showActions={showHeaderActions} />
            <LinkControls linkId={linkId} />
            <LinkMetricsBar linkId={linkId} showChange={true} />
            <Panel>
              <WebsiteChart websiteId={linkId} allowBarDrill={true} />
            </Panel>
            <LinkPanels linkId={linkId} />
          </PageBody>
          <ExpandedViewModal websiteId={linkId} excludedIds={excludedIds} />
        </Column>
      </Grid>
    </LinkProvider>
  );
}
