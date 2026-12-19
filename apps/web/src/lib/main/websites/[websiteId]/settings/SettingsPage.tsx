'use client';
import { WebsiteSettingsPage } from '@/lib/main/settings/websites/[websiteId]/WebsiteSettingsPage';

export function SettingsPage({ websiteId }: { websiteId: string }) {
  return <WebsiteSettingsPage websiteId={websiteId} />;
}
