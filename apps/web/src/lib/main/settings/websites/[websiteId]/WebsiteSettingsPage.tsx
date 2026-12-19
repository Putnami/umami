'use client';
import { Column } from '@umami/react-zen';
import { WebsiteSettings } from '@/lib/main/websites/[websiteId]/settings/WebsiteSettings';
import { WebsiteSettingsHeader } from '@/lib/main/websites/[websiteId]/settings/WebsiteSettingsHeader';
import { WebsiteProvider } from '@/lib/main/websites/WebsiteProvider';

export function WebsiteSettingsPage({ websiteId }: { websiteId: string }) {
  return (
    <WebsiteProvider websiteId={websiteId}>
      <Column margin="2" width="100%" maxWidth="800px" style={{ marginInline: 'auto' }}>
        <WebsiteSettingsHeader />
        <WebsiteSettings websiteId={websiteId} />
      </Column>
    </WebsiteProvider>
  );
}
