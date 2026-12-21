# Migration plan of apps/umami

Counterparts in apps/web.

## No counterpart

- the parallel route slot @modal: `apps/umami/src/app/(main)/websites/[websiteId]/@modal/(.)replays/[sessionId]/page.tsx`
- an intercepting route: `apps/umami/src/app/(main)/websites/[websiteId]/@modal/(.)replays/[sessionId]/page.tsx`
- the parallel route slot @modal: `apps/umami/src/app/(main)/websites/[websiteId]/@modal/(.)sessions/[sessionId]/page.tsx`
- an intercepting route: `apps/umami/src/app/(main)/websites/[websiteId]/@modal/(.)sessions/[sessionId]/page.tsx`
- the parallel route slot @modal: `apps/umami/src/app/(main)/websites/[websiteId]/@modal/default.tsx`
- default.tsx: `apps/umami/src/app/(main)/websites/[websiteId]/@modal/default.tsx`
- a route under a hidden directory, which the Putnami routers skip: serve it from main.ts by hand: `apps/umami/src/app/.well-known/vercel/flags/route.ts`

## next.config

- `env` of `apps/umami/next.config.ts`: declare apiUrl, basePath, cloudMode, cloudUrl, currentVersion, defaultCurrency, defaultLocale, selfTrack, selfRecord under putnami.react.public in conf/.env.yaml: mapping.md#client-processenv-and-base-path
- `basePath` of `apps/umami/next.config.ts`: dropped with the base path: services.md#nextconfig-keys
- `headers` of `apps/umami/next.config.ts`: a middleware that sets the headers on next()'s answer: services.md#nextconfig-keys
- `rewrites` of `apps/umami/next.config.ts`: a rewrite registered with http().rewrite() in main.ts: services.md#nextconfig-keys
- `redirects` of `apps/umami/next.config.ts`: a middleware that answers the redirect: services.md#nextconfig-keys

## Entries, in the order to port them

A route handler or a page moves: it leaves the Next.js app, with the files beside it that nothing left in the app imports. Every other entry is copied, since the routes left on Next.js still use it, and its Next.js copy is deleted in the Finish step. Ported: its counterpart exists, or `putnami next plan --ported` recorded it as ported by hand.

| Kind | File | URL | Putnami | Rule | Ported |
|---|---|---|---|---|---|
| shared | `apps/umami/src/app/(main)/admin/AdminLayout.tsx` |  | `apps/web/src/app/(main)/admin/AdminLayout.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/AdminNav.tsx` |  | `apps/web/src/app/(main)/admin/AdminNav.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/security/AdminSecurityPage.tsx` |  | `apps/web/src/app/(main)/admin/security/AdminSecurityPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/teams/[teamId]/AdminTeamPage.tsx` |  | `apps/web/src/app/(main)/admin/teams/[teamId]/AdminTeamPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/teams/AdminTeamsDataTable.tsx` |  | `apps/web/src/app/(main)/admin/teams/AdminTeamsDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/teams/AdminTeamsPage.tsx` |  | `apps/web/src/app/(main)/admin/teams/AdminTeamsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/teams/AdminTeamsTable.tsx` |  | `apps/web/src/app/(main)/admin/teams/AdminTeamsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserEditForm.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserHeader.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserPage.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserProvider.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserProvider.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserSettings.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserSettings.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserTwoFactorSettings.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserTwoFactorSettings.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserWebsites.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserWebsites.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/UserAddButton.tsx` |  | `apps/web/src/app/(main)/admin/users/UserAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/UserAddForm.tsx` |  | `apps/web/src/app/(main)/admin/users/UserAddForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/UserDeleteForm.tsx` |  | `apps/web/src/app/(main)/admin/users/UserDeleteForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/UsersDataTable.tsx` |  | `apps/web/src/app/(main)/admin/users/UsersDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/UsersPage.tsx` |  | `apps/web/src/app/(main)/admin/users/UsersPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/users/UsersTable.tsx` |  | `apps/web/src/app/(main)/admin/users/UsersTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/websites/AdminWebsitesDataTable.tsx` |  | `apps/web/src/app/(main)/admin/websites/AdminWebsitesDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/websites/AdminWebsitesPage.tsx` |  | `apps/web/src/app/(main)/admin/websites/AdminWebsitesPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/admin/websites/AdminWebsitesTable.tsx` |  | `apps/web/src/app/(main)/admin/websites/AdminWebsitesTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/App.tsx` |  | `apps/web/src/app/(main)/App.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardComponentRenderer.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardComponentRenderer.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardComponentSelect.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardComponentSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/boardConstants.ts` |  | `apps/web/src/app/(main)/boards/[boardId]/boardConstants.ts` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardControls.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardControls.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditBody.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditBody.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditColumn.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditColumn.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditHeader.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditPage.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditRow.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditRow.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardShareCreateForm.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardShareCreateForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardShareDialog.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardShareDialog.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardSharesTable.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardSharesTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewBody.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewBody.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewColumn.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewColumn.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewHeader.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewPage.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewRow.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewRow.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/edit/BoardEditPage.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/edit/BoardEditPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardAddButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardCloneButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardCloneButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardCloneForm.tsx` |  | `apps/web/src/app/(main)/boards/BoardCloneForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/boardComponentRegistry.tsx` |  | `apps/web/src/app/(main)/boards/boardComponentRegistry.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardDeleteButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardDeleteButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardDesignButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardDesignButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardEditButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardEditButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardEditForm.tsx` |  | `apps/web/src/app/(main)/boards/BoardEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardEntityBadge.tsx` |  | `apps/web/src/app/(main)/boards/BoardEntityBadge.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardEventPropertyField.tsx` |  | `apps/web/src/app/(main)/boards/BoardEventPropertyField.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardProvider.tsx` |  | `apps/web/src/app/(main)/boards/BoardProvider.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardsDataTable.tsx` |  | `apps/web/src/app/(main)/boards/BoardsDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardsPage.tsx` |  | `apps/web/src/app/(main)/boards/BoardsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/BoardsTable.tsx` |  | `apps/web/src/app/(main)/boards/BoardsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/eventPropertyConfig.ts` |  | `apps/web/src/app/(main)/boards/eventPropertyConfig.ts` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/TextBlock.tsx` |  | `apps/web/src/app/(main)/boards/TextBlock.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/useBoardEntityAvailability.ts` |  | `apps/web/src/app/(main)/boards/useBoardEntityAvailability.ts` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/boards/useBoardEntityBadgeProps.ts` |  | `apps/web/src/app/(main)/boards/useBoardEntityBadgeProps.ts` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/console/[websiteId]/TestConsolePage.tsx` |  | `apps/web/src/app/(main)/console/[websiteId]/TestConsolePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardEditHeader.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardEditHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardEditPage.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardEditPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardProvider.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardProvider.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardViewHeader.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardViewHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardViewPage.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardViewPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/edit/LinkEditPage.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/edit/LinkEditPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkControls.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkControls.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkHeader.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkMetricsBar.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkMetricsBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkPage.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkPanels.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkPanels.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkShareForm.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkShareForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/LinkAddButton.tsx` |  | `apps/web/src/app/(main)/links/LinkAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/LinkDeleteButton.tsx` |  | `apps/web/src/app/(main)/links/LinkDeleteButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/LinkEditButton.tsx` |  | `apps/web/src/app/(main)/links/LinkEditButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/LinkEditForm.tsx` |  | `apps/web/src/app/(main)/links/LinkEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/LinkProvider.tsx` |  | `apps/web/src/app/(main)/links/LinkProvider.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/LinksDataTable.tsx` |  | `apps/web/src/app/(main)/links/LinksDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/LinksPage.tsx` |  | `apps/web/src/app/(main)/links/LinksPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/LinksTable.tsx` |  | `apps/web/src/app/(main)/links/LinksTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/links/LinksUpgradePlaceholder.tsx` |  | `apps/web/src/app/(main)/links/LinksUpgradePlaceholder.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/MobileNav.tsx` |  | `apps/web/src/app/(main)/MobileNav.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/edit/PixelEditPage.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/edit/PixelEditPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelControls.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelControls.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelHeader.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelMetricsBar.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelMetricsBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelPage.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelPanels.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelPanels.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelShareForm.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelShareForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelAddButton.tsx` |  | `apps/web/src/app/(main)/pixels/PixelAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelDeleteButton.tsx` |  | `apps/web/src/app/(main)/pixels/PixelDeleteButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelEditButton.tsx` |  | `apps/web/src/app/(main)/pixels/PixelEditButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelEditForm.tsx` |  | `apps/web/src/app/(main)/pixels/PixelEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelProvider.tsx` |  | `apps/web/src/app/(main)/pixels/PixelProvider.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelsDataTable.tsx` |  | `apps/web/src/app/(main)/pixels/PixelsDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelsPage.tsx` |  | `apps/web/src/app/(main)/pixels/PixelsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelsTable.tsx` |  | `apps/web/src/app/(main)/pixels/PixelsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeyAddButton.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeyAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeyAddForm.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeyAddForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeyDeleteButton.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeyDeleteButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeysPage.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeysPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeysTable.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeysTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/DateRangeSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/DateRangeSetting.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/LanguageSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/LanguageSetting.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/PreferenceSettings.tsx` |  | `apps/web/src/app/(main)/settings/preferences/PreferenceSettings.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/PreferencesPage.tsx` |  | `apps/web/src/app/(main)/settings/preferences/PreferencesPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/ThemeSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/ThemeSetting.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/TimeFormatSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/TimeFormatSetting.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/TimezoneSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/TimezoneSetting.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/VersionSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/VersionSetting.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/profile/ProfilePage.tsx` |  | `apps/web/src/app/(main)/settings/profile/ProfilePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/profile/ProfileSettings.tsx` |  | `apps/web/src/app/(main)/settings/profile/ProfileSettings.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/security/PasswordChangeButton.tsx` |  | `apps/web/src/app/(main)/settings/security/PasswordChangeButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/security/PasswordEditForm.tsx` |  | `apps/web/src/app/(main)/settings/security/PasswordEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/security/UserSecurityPage.tsx` |  | `apps/web/src/app/(main)/settings/security/UserSecurityPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/SettingsLayout.tsx` |  | `apps/web/src/app/(main)/settings/SettingsLayout.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/SettingsNav.tsx` |  | `apps/web/src/app/(main)/settings/SettingsNav.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/teams/[teamId]/TeamSettingsPage.tsx` |  | `apps/web/src/app/(main)/settings/teams/[teamId]/TeamSettingsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/teams/TeamsSettingsPage.tsx` |  | `apps/web/src/app/(main)/settings/teams/TeamsSettingsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/websites/[websiteId]/WebsiteSettingsPage.tsx` |  | `apps/web/src/app/(main)/settings/websites/[websiteId]/WebsiteSettingsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/settings/websites/WebsitesSettingsPage.tsx` |  | `apps/web/src/app/(main)/settings/websites/WebsitesSettingsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/SideNav.tsx` |  | `apps/web/src/app/(main)/SideNav.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamDeleteForm.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamDeleteForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamEditForm.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamManage.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamManage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMemberEditButton.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMemberEditButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMemberEditForm.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMemberEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMemberRemoveButton.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMemberRemoveButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMembersDataTable.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMembersDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMembersTable.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMembersTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamSettings.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamSettings.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamTwoFactorSettings.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamTwoFactorSettings.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamWebsiteRemoveButton.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamWebsiteRemoveButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamWebsitesDataTable.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamWebsitesDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamWebsitesTable.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamWebsitesTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamAddForm.tsx` |  | `apps/web/src/app/(main)/teams/TeamAddForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamJoinForm.tsx` |  | `apps/web/src/app/(main)/teams/TeamJoinForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamLeaveButton.tsx` |  | `apps/web/src/app/(main)/teams/TeamLeaveButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamLeaveForm.tsx` |  | `apps/web/src/app/(main)/teams/TeamLeaveForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamMemberAddForm.tsx` |  | `apps/web/src/app/(main)/teams/TeamMemberAddForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamProvider.tsx` |  | `apps/web/src/app/(main)/teams/TeamProvider.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsAddButton.tsx` |  | `apps/web/src/app/(main)/teams/TeamsAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsDataTable.tsx` |  | `apps/web/src/app/(main)/teams/TeamsDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsHeader.tsx` |  | `apps/web/src/app/(main)/teams/TeamsHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsJoinButton.tsx` |  | `apps/web/src/app/(main)/teams/TeamsJoinButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsMemberAddButton.tsx` |  | `apps/web/src/app/(main)/teams/TeamsMemberAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsPage.tsx` |  | `apps/web/src/app/(main)/teams/TeamsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsTable.tsx` |  | `apps/web/src/app/(main)/teams/TeamsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/TopNav.tsx` |  | `apps/web/src/app/(main)/TopNav.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/UpdateNotice.tsx` |  | `apps/web/src/app/(main)/UpdateNotice.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/Attribution.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/attribution/Attribution.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/AttributionPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/attribution/AttributionPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/Breakdown.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/breakdown/Breakdown.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/BreakdownPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/breakdown/BreakdownPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/FieldSelectForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/breakdown/FieldSelectForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/BoardFunnel.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/BoardFunnel.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/EventDataFilterRow.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/EventDataFilterRow.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/format.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/format.ts` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/Funnel.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/Funnel.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelAddButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelBreakdown.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelBreakdown.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelExpandedView.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelExpandedView.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelStepLabel.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelStepLabel.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/BoardGoal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/BoardGoal.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/Goal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/Goal.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalAddButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalBreakdown.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalBreakdown.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalExpandedView.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalExpandedView.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/Heatmap.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/Heatmap.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/HeatmapsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/HeatmapsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/Journey.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/journeys/Journey.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/JourneysPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/journeys/JourneysPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/Performance.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/performance/Performance.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/PerformancePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/performance/PerformancePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/Retention.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/retention/Retention.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/RetentionPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/retention/RetentionPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/Revenue.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/Revenue.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenuePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenuePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueSessionsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueSessionsDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/useBoardRevenueCurrency.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/useBoardRevenueCurrency.ts` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/BoardUTM.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/utm/BoardUTM.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/UTM.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/utm/UTM.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/UTMPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/utm/UTMPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/annotations/AnnotationDeleteButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/annotations/AnnotationEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationsButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/annotations/AnnotationsButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationsModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/annotations/AnnotationsModal.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortAddButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortDeleteButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortEditButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortEditButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortsDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/compare/ComparePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/compare/ComparePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/compare/CompareTables.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/compare/CompareTables.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/errors/[issueId]/ErrorIssuePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/errors/[issueId]/ErrorIssuePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/errors/ErrorShared.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/errors/ErrorShared.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/errors/ErrorsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/errors/ErrorsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/event-data/EventDataPivotTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/event-data/EventDataPivotTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/BoardEventProperties.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/BoardEventProperties.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventProperties.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventProperties.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventsDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventsMetricsBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/ExpandedViewModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/ExpandedViewModal.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/AdsConnectionSelect.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/AdsConnectionSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/format.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/format.ts` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsConversionsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsConversionsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeActiveUsers.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeActiveUsers.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeMetricsBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeCountries.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimeCountries.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeHeader.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimeHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeLog.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimeLog.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimePaths.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimePaths.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeReferrers.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimeReferrers.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayback.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayback.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayer.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayer.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplaySaveForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplaySaveForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplayFilterButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplayFilterButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplayModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplayModal.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplaysDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplaysDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplaysPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplaysPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplaysTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplaysTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/SavedReplaysDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/SavedReplaysDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/SavedReplaysTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/SavedReplaysTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsolePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/search-console/SearchConsolePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentAddButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentDeleteButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentEditButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentEditButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentsDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/session-data/SessionDataPivotTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/session-data/SessionDataPivotTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/session-data/SessionPropertyChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/session-data/SessionPropertyChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionActivity.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionActivity.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionData.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionData.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionDeleteButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionInfo.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionInfo.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionModal.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfile.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionProfile.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfileModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionProfileModal.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProperties.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionProperties.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionsDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionStats.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionStats.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/constants.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/constants.ts` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/SettingsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/SettingsPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/ShareDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/ShareDeleteButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/ShareEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/ShareEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/SharesTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/SharesTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteData.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteData.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteDeleteForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteDeleteForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteReplaySettings.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteReplaySettings.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteResetForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteResetForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteSettings.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteSettings.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteSettingsHeader.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteSettingsHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteShareForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteShareForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteTrackingCode.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteTrackingCode.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteTransferForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteTransferForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteControls.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteControls.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteExpandedMenu.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteExpandedMenu.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteExpandedView.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteExpandedView.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteHeader.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteLayout.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteLayout.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteMetricsBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteNav.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteNav.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsitePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsitePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsitePanels.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsitePanels.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/WebsiteAddButton.tsx` |  | `apps/web/src/app/(main)/websites/WebsiteAddButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/WebsiteAddForm.tsx` |  | `apps/web/src/app/(main)/websites/WebsiteAddForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/WebsiteProvider.tsx` |  | `apps/web/src/app/(main)/websites/WebsiteProvider.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/WebsitesDataTable.tsx` |  | `apps/web/src/app/(main)/websites/WebsitesDataTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/WebsitesHeader.tsx` |  | `apps/web/src/app/(main)/websites/WebsitesHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/WebsitesPage.tsx` |  | `apps/web/src/app/(main)/websites/WebsitesPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/WebsiteSparkline.tsx` |  | `apps/web/src/app/(main)/websites/WebsiteSparkline.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/(main)/websites/WebsitesTable.tsx` |  | `apps/web/src/app/(main)/websites/WebsitesTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/login/LoginForm.tsx` |  | `apps/web/src/app/login/LoginForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/login/LoginPage.tsx` |  | `apps/web/src/app/login/LoginPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/login/two-factor/LoginTwoFactorPage.tsx` |  | `apps/web/src/app/login/two-factor/LoginTwoFactorPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/logout/LogoutPage.tsx` |  | `apps/web/src/app/logout/LogoutPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/Providers.tsx` |  | `apps/web/src/app/Providers.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/share/[slug]/[[...path]]/ShareBranding.tsx` |  | `apps/web/src/app/share/[slug]/[[...path]]/ShareBranding.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/share/[slug]/[[...path]]/ShareFooter.tsx` |  | `apps/web/src/app/share/[slug]/[[...path]]/ShareFooter.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/share/[slug]/[[...path]]/ShareNav.tsx` |  | `apps/web/src/app/share/[slug]/[[...path]]/ShareNav.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/share/[slug]/[[...path]]/SharePage.tsx` |  | `apps/web/src/app/share/[slug]/[[...path]]/SharePage.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/share/ShareProvider.tsx` |  | `apps/web/src/app/share/ShareProvider.tsx` | mapping.md | no |
| shared | `apps/umami/src/app/sso/SSOPage.tsx` |  | `apps/web/src/app/sso/SSOPage.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/charts/BarChart.tsx` |  | `apps/web/src/components/charts/BarChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/charts/BubbleChart.tsx` |  | `apps/web/src/components/charts/BubbleChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/charts/Chart.tsx` |  | `apps/web/src/components/charts/Chart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/charts/ChartAnnotationMarkers.tsx` |  | `apps/web/src/components/charts/ChartAnnotationMarkers.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/charts/ChartTooltip.tsx` |  | `apps/web/src/components/charts/ChartTooltip.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/charts/DistributionBarChart.tsx` |  | `apps/web/src/components/charts/DistributionBarChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/charts/PieChart.tsx` |  | `apps/web/src/components/charts/PieChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/ActionForm.tsx` |  | `apps/web/src/components/common/ActionForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/AnimatedDiv.tsx` |  | `apps/web/src/components/common/AnimatedDiv.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/Avatar.tsx` |  | `apps/web/src/components/common/Avatar.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/Badge.tsx` |  | `apps/web/src/components/common/Badge.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/ComboBox.tsx` |  | `apps/web/src/components/common/ComboBox.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/ConfirmationForm.tsx` |  | `apps/web/src/components/common/ConfirmationForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/ControlledDialog.tsx` |  | `apps/web/src/components/common/ControlledDialog.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/CopyButton.tsx` |  | `apps/web/src/components/common/CopyButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/DataGrid.tsx` |  | `apps/web/src/components/common/DataGrid.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/DateDisplay.tsx` |  | `apps/web/src/components/common/DateDisplay.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/DateDistance.tsx` |  | `apps/web/src/components/common/DateDistance.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/Empty.tsx` |  | `apps/web/src/components/common/Empty.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/EmptyPlaceholder.tsx` |  | `apps/web/src/components/common/EmptyPlaceholder.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/ErrorBoundary.tsx` |  | `apps/web/src/components/common/ErrorBoundary.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/ErrorMessage.tsx` |  | `apps/web/src/components/common/ErrorMessage.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/ExternalLink.tsx` |  | `apps/web/src/components/common/ExternalLink.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/Favicon.tsx` |  | `apps/web/src/components/common/Favicon.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/FilterLink.tsx` |  | `apps/web/src/components/common/FilterLink.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/FilterRecord.tsx` |  | `apps/web/src/components/common/FilterRecord.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/GridRow.tsx` |  | `apps/web/src/components/common/GridRow.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/IconLabel.tsx` |  | `apps/web/src/components/common/IconLabel.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/Link.tsx` |  | `apps/web/src/components/common/Link.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/LinkButton.tsx` |  | `apps/web/src/components/common/LinkButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/LoadingPanel.tsx` |  | `apps/web/src/components/common/LoadingPanel.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/MultiSelect.tsx` |  | `apps/web/src/components/common/MultiSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/NavMenu.tsx` |  | `apps/web/src/components/common/NavMenu.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/OtpInput.tsx` |  | `apps/web/src/components/common/OtpInput.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/OverlayScrollArea.tsx` |  | `apps/web/src/components/common/OverlayScrollArea.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/PageBody.tsx` |  | `apps/web/src/components/common/PageBody.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/PageHeader.tsx` |  | `apps/web/src/components/common/PageHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/Pager.tsx` |  | `apps/web/src/components/common/Pager.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/Panel.tsx` |  | `apps/web/src/components/common/Panel.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/SectionHeader.tsx` |  | `apps/web/src/components/common/SectionHeader.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/SortableLabel.tsx` |  | `apps/web/src/components/common/SortableLabel.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/TypeConfirmationForm.tsx` |  | `apps/web/src/components/common/TypeConfirmationForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/common/TypeIcon.tsx` |  | `apps/web/src/components/common/TypeIcon.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/context/useBoard.ts` |  | `apps/web/src/components/hooks/context/useBoard.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/context/useLink.ts` |  | `apps/web/src/components/hooks/context/useLink.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/context/usePixel.ts` |  | `apps/web/src/components/hooks/context/usePixel.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/context/useShare.ts` |  | `apps/web/src/components/hooks/context/useShare.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/context/useTeam.ts` |  | `apps/web/src/components/hooks/context/useTeam.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/context/useUser.ts` |  | `apps/web/src/components/hooks/context/useUser.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/context/useWebsite.ts` |  | `apps/web/src/components/hooks/context/useWebsite.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/index.ts` |  | `apps/web/src/components/hooks/index.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useActiveUsersQuery.ts` |  | `apps/web/src/components/hooks/queries/useActiveUsersQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useAdsConnectionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useAdsConnectionsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useAnalyticsQuery.ts` |  | `apps/web/src/components/hooks/queries/useAnalyticsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useApiKeysQuery.ts` |  | `apps/web/src/components/hooks/queries/useApiKeysQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useAttributionQuery.ts` |  | `apps/web/src/components/hooks/queries/useAttributionQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useBoardQuery.ts` |  | `apps/web/src/components/hooks/queries/useBoardQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useBoardSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/useBoardSharesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useBoardsQuery.ts` |  | `apps/web/src/components/hooks/queries/useBoardsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useBreakdownQuery.ts` |  | `apps/web/src/components/hooks/queries/useBreakdownQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useDashboardQuery.ts` |  | `apps/web/src/components/hooks/queries/useDashboardQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useDateRangeQuery.ts` |  | `apps/web/src/components/hooks/queries/useDateRangeQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useDeleteQuery.ts` |  | `apps/web/src/components/hooks/queries/useDeleteQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useEventDataPivotQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventDataPivotQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useEventDataPropertiesQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventDataPropertiesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useEventDataQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventDataQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useEventStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventStatsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useFunnelQuery.ts` |  | `apps/web/src/components/hooks/queries/useFunnelQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useGoalQuery.ts` |  | `apps/web/src/components/hooks/queries/useGoalQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useGoogleAdsQuery.ts` |  | `apps/web/src/components/hooks/queries/useGoogleAdsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useHeatmapQuery.ts` |  | `apps/web/src/components/hooks/queries/useHeatmapQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useJourneyQuery.ts` |  | `apps/web/src/components/hooks/queries/useJourneyQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useLinkQuery.ts` |  | `apps/web/src/components/hooks/queries/useLinkQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useLinkSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/useLinkSharesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useLinksQuery.ts` |  | `apps/web/src/components/hooks/queries/useLinksQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useLoginQuery.ts` |  | `apps/web/src/components/hooks/queries/useLoginQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePerformanceChartQuery.ts` |  | `apps/web/src/components/hooks/queries/usePerformanceChartQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePerformanceMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePerformanceMetricsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePerformanceStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePerformanceStatsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePixelQuery.ts` |  | `apps/web/src/components/hooks/queries/usePixelQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePixelSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePixelSharesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePixelsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePixelsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyArraySeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyArraySeriesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyDateSeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyDateSeriesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyFieldsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyFieldsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyNumericSeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyNumericSeriesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyNumericStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyNumericStatsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertySeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertySeriesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyValuesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyValuesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useRealtimeQuery.ts` |  | `apps/web/src/components/hooks/queries/useRealtimeQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useReplayQuery.ts` |  | `apps/web/src/components/hooks/queries/useReplayQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useReplaySavedQuery.ts` |  | `apps/web/src/components/hooks/queries/useReplaySavedQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useReplaysQuery.ts` |  | `apps/web/src/components/hooks/queries/useReplaysQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useRetentionQuery.ts` |  | `apps/web/src/components/hooks/queries/useRetentionQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useRevenueChartQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueChartQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useRevenueMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueMetricsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useRevenueSessionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueSessionsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useRevenueStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueStatsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSavedDefinitionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useSavedDefinitionsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSavedReplaysQuery.ts` |  | `apps/web/src/components/hooks/queries/useSavedReplaysQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSearchConsoleQuery.ts` |  | `apps/web/src/components/hooks/queries/useSearchConsoleQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionActivityQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionActivityQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataActivityStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataActivityStatsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataPivotQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataPivotQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataPropertiesQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataPropertiesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataValuesQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataValuesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionReplaysQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionReplaysQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useShareTokenQuery.ts` |  | `apps/web/src/components/hooks/queries/useShareTokenQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useTeamMembersQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamMembersQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useTeamQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useTeamsQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useTeamWebsitesQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamWebsitesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useTwoFactorStatusQuery.ts` |  | `apps/web/src/components/hooks/queries/useTwoFactorStatusQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useTwoFactorUserStatus.ts` |  | `apps/web/src/components/hooks/queries/useTwoFactorUserStatus.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useTwoFactorVerifyMutation.ts` |  | `apps/web/src/components/hooks/queries/useTwoFactorVerifyMutation.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useUpdateQuery.ts` |  | `apps/web/src/components/hooks/queries/useUpdateQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useUserQuery.ts` |  | `apps/web/src/components/hooks/queries/useUserQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useUsersQuery.ts` |  | `apps/web/src/components/hooks/queries/useUsersQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useUserTeamsQuery.ts` |  | `apps/web/src/components/hooks/queries/useUserTeamsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useUserWebsitesQuery.ts` |  | `apps/web/src/components/hooks/queries/useUserWebsitesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useUTMMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useUTMMetricsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteAnnotationsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteAnnotationsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteCohortQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteCohortQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteCohortsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteCohortsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteEventsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteEventsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteEventsSeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteEventsSeriesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteExpandedMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteExpandedMetricsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteListChartsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteListChartsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteMetricsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsitePageviewsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsitePageviewsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSegmentQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSegmentQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSegmentsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSegmentsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSessionQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSessionQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSessionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSessionsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSessionStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSessionStatsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSharesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsitesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsitesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteStatsQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteValuesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteValuesQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/queries/useWeeklyTrafficQuery.ts` |  | `apps/web/src/components/hooks/queries/useWeeklyTrafficQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useApi.ts` |  | `apps/web/src/components/hooks/useApi.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useBarDrillDown.ts` |  | `apps/web/src/components/hooks/useBarDrillDown.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useConfig.ts` |  | `apps/web/src/components/hooks/useConfig.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useCountryNames.ts` |  | `apps/web/src/components/hooks/useCountryNames.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useDateParameters.ts` |  | `apps/web/src/components/hooks/useDateParameters.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useDateRange.ts` |  | `apps/web/src/components/hooks/useDateRange.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useDocumentClick.ts` |  | `apps/web/src/components/hooks/useDocumentClick.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useEscapeKey.ts` |  | `apps/web/src/components/hooks/useEscapeKey.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useFields.ts` |  | `apps/web/src/components/hooks/useFields.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useFilterParameters.ts` |  | `apps/web/src/components/hooks/useFilterParameters.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useFilters.ts` |  | `apps/web/src/components/hooks/useFilters.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useFlag.ts` |  | `apps/web/src/components/hooks/useFlag.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useForceUpdate.ts` |  | `apps/web/src/components/hooks/useForceUpdate.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useFormat.ts` |  | `apps/web/src/components/hooks/useFormat.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useGlobalState.ts` |  | `apps/web/src/components/hooks/useGlobalState.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useLanguageNames.ts` |  | `apps/web/src/components/hooks/useLanguageNames.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useLocale.ts` |  | `apps/web/src/components/hooks/useLocale.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useMessages.ts` |  | `apps/web/src/components/hooks/useMessages.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useMobile.ts` |  | `apps/web/src/components/hooks/useMobile.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useModified.ts` |  | `apps/web/src/components/hooks/useModified.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useNavigation.ts` |  | `apps/web/src/components/hooks/useNavigation.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useOperatorLabels.ts` |  | `apps/web/src/components/hooks/useOperatorLabels.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/usePagedQuery.ts` |  | `apps/web/src/components/hooks/usePagedQuery.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/usePageParameters.ts` |  | `apps/web/src/components/hooks/usePageParameters.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useReducedMotion.ts` |  | `apps/web/src/components/hooks/useReducedMotion.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useRegionNames.ts` |  | `apps/web/src/components/hooks/useRegionNames.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useSlug.ts` |  | `apps/web/src/components/hooks/useSlug.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useSticky.ts` |  | `apps/web/src/components/hooks/useSticky.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useSubscription.ts` |  | `apps/web/src/components/hooks/useSubscription.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useTimezone.ts` |  | `apps/web/src/components/hooks/useTimezone.ts` | mapping.md | no |
| shared | `apps/umami/src/components/hooks/useWebsiteNavItems.tsx` |  | `apps/web/src/components/hooks/useWebsiteNavItems.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/icons.ts` |  | `apps/web/src/components/icons.ts` | mapping.md | no |
| shared | `apps/umami/src/components/input/ActionSelect.tsx` |  | `apps/web/src/components/input/ActionSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/BoardSelect.tsx` |  | `apps/web/src/components/input/BoardSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/CurrencySelect.tsx` |  | `apps/web/src/components/input/CurrencySelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/DateFilter.tsx` |  | `apps/web/src/components/input/DateFilter.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/DialogButton.tsx` |  | `apps/web/src/components/input/DialogButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/DownloadButton.tsx` |  | `apps/web/src/components/input/DownloadButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/ExportButton.tsx` |  | `apps/web/src/components/input/ExportButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/FieldFilters.tsx` |  | `apps/web/src/components/input/FieldFilters.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/FilterBar.tsx` |  | `apps/web/src/components/input/FilterBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/FilterButtons.tsx` |  | `apps/web/src/components/input/FilterButtons.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/FilterEditForm.tsx` |  | `apps/web/src/components/input/FilterEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/LanguageButton.tsx` |  | `apps/web/src/components/input/LanguageButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/LanguageMenu.tsx` |  | `apps/web/src/components/input/LanguageMenu.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/LinkSelect.tsx` |  | `apps/web/src/components/input/LinkSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/LookupField.tsx` |  | `apps/web/src/components/input/LookupField.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/MenuButton.tsx` |  | `apps/web/src/components/input/MenuButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/MobileMenuButton.tsx` |  | `apps/web/src/components/input/MobileMenuButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/MonthFilter.tsx` |  | `apps/web/src/components/input/MonthFilter.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/MonthSelect.tsx` |  | `apps/web/src/components/input/MonthSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/PixelSelect.tsx` |  | `apps/web/src/components/input/PixelSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/PreferencesButton.tsx` |  | `apps/web/src/components/input/PreferencesButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/ProfileButton.tsx` |  | `apps/web/src/components/input/ProfileButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/SavedDefinitionEditButton.tsx` |  | `apps/web/src/components/input/SavedDefinitionEditButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/SegmentFilters.tsx` |  | `apps/web/src/components/input/SegmentFilters.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/TeamsButton.tsx` |  | `apps/web/src/components/input/TeamsButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/ThemeModeSelector.tsx` |  | `apps/web/src/components/input/ThemeModeSelector.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/UnitFilter.tsx` |  | `apps/web/src/components/input/UnitFilter.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/UserButton.tsx` |  | `apps/web/src/components/input/UserButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/UserSelect.tsx` |  | `apps/web/src/components/input/UserSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/WebsiteDateFilter.tsx` |  | `apps/web/src/components/input/WebsiteDateFilter.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/WebsiteFilterButton.tsx` |  | `apps/web/src/components/input/WebsiteFilterButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/WebsiteSelect.tsx` |  | `apps/web/src/components/input/WebsiteSelect.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/input/WebsiteValueComboBox.tsx` |  | `apps/web/src/components/input/WebsiteValueComboBox.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/messages.ts` |  | `apps/web/src/components/messages.ts` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/ActiveUsers.tsx` |  | `apps/web/src/components/metrics/ActiveUsers.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/ChangeLabel.tsx` |  | `apps/web/src/components/metrics/ChangeLabel.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/DatePickerForm.tsx` |  | `apps/web/src/components/metrics/DatePickerForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/EventData.tsx` |  | `apps/web/src/components/metrics/EventData.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/EventsChart.tsx` |  | `apps/web/src/components/metrics/EventsChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/Legend.tsx` |  | `apps/web/src/components/metrics/Legend.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/ListTable.tsx` |  | `apps/web/src/components/metrics/ListTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/MetricCard.tsx` |  | `apps/web/src/components/metrics/MetricCard.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/MetricLabel.tsx` |  | `apps/web/src/components/metrics/MetricLabel.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/MetricsBar.tsx` |  | `apps/web/src/components/metrics/MetricsBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/MetricsExpandedTable.tsx` |  | `apps/web/src/components/metrics/MetricsExpandedTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/MetricsTable.tsx` |  | `apps/web/src/components/metrics/MetricsTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/PageviewsChart.tsx` |  | `apps/web/src/components/metrics/PageviewsChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/RealtimeChart.tsx` |  | `apps/web/src/components/metrics/RealtimeChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/WeeklyTraffic.tsx` |  | `apps/web/src/components/metrics/WeeklyTraffic.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/metrics/WorldMap.tsx` |  | `apps/web/src/components/metrics/WorldMap.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/modals/PasswordChangeRequiredModal.tsx` |  | `apps/web/src/components/modals/PasswordChangeRequiredModal.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/modals/TwoFactorDisableModal.tsx` |  | `apps/web/src/components/modals/TwoFactorDisableModal.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/modals/TwoFactorSetupModal.tsx` |  | `apps/web/src/components/modals/TwoFactorSetupModal.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/modals/TwoFactorSuccessModal.tsx` |  | `apps/web/src/components/modals/TwoFactorSuccessModal.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/property-data/getPropertyTableData.ts` |  | `apps/web/src/components/property-data/getPropertyTableData.ts` | mapping.md | no |
| shared | `apps/umami/src/components/property-data/PropertyChart.tsx` |  | `apps/web/src/components/property-data/PropertyChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/property-data/PropertyDateChart.tsx` |  | `apps/web/src/components/property-data/PropertyDateChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/property-data/PropertyFilterBar.tsx` |  | `apps/web/src/components/property-data/PropertyFilterBar.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/property-data/PropertyFilterButton.tsx` |  | `apps/web/src/components/property-data/PropertyFilterButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/property-data/PropertyFilterEditForm.tsx` |  | `apps/web/src/components/property-data/PropertyFilterEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/property-data/PropertyFilterRecord.tsx` |  | `apps/web/src/components/property-data/PropertyFilterRecord.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/property-data/PropertyFilters.tsx` |  | `apps/web/src/components/property-data/PropertyFilters.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/property-data/PropertyNumericChart.tsx` |  | `apps/web/src/components/property-data/PropertyNumericChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/share/SharedSharesTable.tsx` |  | `apps/web/src/components/share/SharedSharesTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/share/SimpleShareCreateForm.tsx` |  | `apps/web/src/components/share/SimpleShareCreateForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/share/SimpleShareEditButton.tsx` |  | `apps/web/src/components/share/SimpleShareEditButton.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/share/SimpleShareEditForm.tsx` |  | `apps/web/src/components/share/SimpleShareEditForm.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/share/SimpleSharesTable.tsx` |  | `apps/web/src/components/share/SimpleSharesTable.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/AddUser.tsx` |  | `apps/web/src/components/svg/AddUser.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/BarChart.tsx` |  | `apps/web/src/components/svg/BarChart.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Bars.tsx` |  | `apps/web/src/components/svg/Bars.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Bolt.tsx` |  | `apps/web/src/components/svg/Bolt.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Bookmark.tsx` |  | `apps/web/src/components/svg/Bookmark.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Change.tsx` |  | `apps/web/src/components/svg/Change.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Compare.tsx` |  | `apps/web/src/components/svg/Compare.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Dashboard.tsx` |  | `apps/web/src/components/svg/Dashboard.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Download.tsx` |  | `apps/web/src/components/svg/Download.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Expand.tsx` |  | `apps/web/src/components/svg/Expand.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Export.tsx` |  | `apps/web/src/components/svg/Export.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Flag.tsx` |  | `apps/web/src/components/svg/Flag.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Funnel.tsx` |  | `apps/web/src/components/svg/Funnel.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Gauge.tsx` |  | `apps/web/src/components/svg/Gauge.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Gear.tsx` |  | `apps/web/src/components/svg/Gear.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/index.ts` |  | `apps/web/src/components/svg/index.ts` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Lightbulb.tsx` |  | `apps/web/src/components/svg/Lightbulb.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Lightning.tsx` |  | `apps/web/src/components/svg/Lightning.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Location.tsx` |  | `apps/web/src/components/svg/Location.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Lock.tsx` |  | `apps/web/src/components/svg/Lock.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Logo.tsx` |  | `apps/web/src/components/svg/Logo.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/LogoWhite.tsx` |  | `apps/web/src/components/svg/LogoWhite.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Magnet.tsx` |  | `apps/web/src/components/svg/Magnet.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Money.tsx` |  | `apps/web/src/components/svg/Money.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Network.tsx` |  | `apps/web/src/components/svg/Network.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Nodes.tsx` |  | `apps/web/src/components/svg/Nodes.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Overview.tsx` |  | `apps/web/src/components/svg/Overview.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Path.tsx` |  | `apps/web/src/components/svg/Path.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Profile.tsx` |  | `apps/web/src/components/svg/Profile.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Pushpin.tsx` |  | `apps/web/src/components/svg/Pushpin.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Redo.tsx` |  | `apps/web/src/components/svg/Redo.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Reports.tsx` |  | `apps/web/src/components/svg/Reports.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Security.tsx` |  | `apps/web/src/components/svg/Security.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Speaker.tsx` |  | `apps/web/src/components/svg/Speaker.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Switch.tsx` |  | `apps/web/src/components/svg/Switch.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Tag.tsx` |  | `apps/web/src/components/svg/Tag.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Target.tsx` |  | `apps/web/src/components/svg/Target.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Visitor.tsx` |  | `apps/web/src/components/svg/Visitor.tsx` | mapping.md | no |
| shared | `apps/umami/src/components/svg/Website.tsx` |  | `apps/web/src/components/svg/Website.tsx` | mapping.md | no |
| shared | `apps/umami/src/generated/prisma/client.ts` |  | `apps/web/src/generated/prisma/client.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/commonInputTypes.ts` |  | `apps/web/src/generated/prisma/commonInputTypes.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/enums.ts` |  | `apps/web/src/generated/prisma/enums.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/internal/class.ts` |  | `apps/web/src/generated/prisma/internal/class.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/internal/prismaNamespace.ts` |  | `apps/web/src/generated/prisma/internal/prismaNamespace.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models.ts` |  | `apps/web/src/generated/prisma/models.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Annotation.ts` |  | `apps/web/src/generated/prisma/models/Annotation.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/ApiKey.ts` |  | `apps/web/src/generated/prisma/models/ApiKey.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/AppSetting.ts` |  | `apps/web/src/generated/prisma/models/AppSetting.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Board.ts` |  | `apps/web/src/generated/prisma/models/Board.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/ErrorEvent.ts` |  | `apps/web/src/generated/prisma/models/ErrorEvent.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/ErrorIssue.ts` |  | `apps/web/src/generated/prisma/models/ErrorIssue.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/ErrorRateLimit.ts` |  | `apps/web/src/generated/prisma/models/ErrorRateLimit.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/EventData.ts` |  | `apps/web/src/generated/prisma/models/EventData.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/HeatmapEvent.ts` |  | `apps/web/src/generated/prisma/models/HeatmapEvent.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Link.ts` |  | `apps/web/src/generated/prisma/models/Link.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Pixel.ts` |  | `apps/web/src/generated/prisma/models/Pixel.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Report.ts` |  | `apps/web/src/generated/prisma/models/Report.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Revenue.ts` |  | `apps/web/src/generated/prisma/models/Revenue.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Segment.ts` |  | `apps/web/src/generated/prisma/models/Segment.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Session.ts` |  | `apps/web/src/generated/prisma/models/Session.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/SessionData.ts` |  | `apps/web/src/generated/prisma/models/SessionData.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/SessionLink.ts` |  | `apps/web/src/generated/prisma/models/SessionLink.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/SessionReplay.ts` |  | `apps/web/src/generated/prisma/models/SessionReplay.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/SessionReplaySaved.ts` |  | `apps/web/src/generated/prisma/models/SessionReplaySaved.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Share.ts` |  | `apps/web/src/generated/prisma/models/Share.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Team.ts` |  | `apps/web/src/generated/prisma/models/Team.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/TeamUser.ts` |  | `apps/web/src/generated/prisma/models/TeamUser.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorAuth.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorAuth.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorBackupCode.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorBackupCode.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorOtpUsed.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorOtpUsed.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorRateLimit.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorRateLimit.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/User.ts` |  | `apps/web/src/generated/prisma/models/User.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/Website.ts` |  | `apps/web/src/generated/prisma/models/Website.ts` | mapping.md | yes |
| shared | `apps/umami/src/generated/prisma/models/WebsiteEvent.ts` |  | `apps/web/src/generated/prisma/models/WebsiteEvent.ts` | mapping.md | yes |
| shared | `apps/umami/src/index.ts` |  | `apps/web/src/index.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/analytics-query.ts` |  | `apps/web/src/lib/analytics-query.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/annotations.ts` |  | `apps/web/src/lib/annotations.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/api-url.ts` |  | `apps/web/src/lib/api-url.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/app-secret.ts` |  | `apps/web/src/lib/app-secret.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/boardComponentCompatibility.ts` |  | `apps/web/src/lib/boardComponentCompatibility.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/boards.ts` |  | `apps/web/src/lib/boards.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/charts.ts` |  | `apps/web/src/lib/charts.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/clickhouse.ts` |  | `apps/web/src/lib/clickhouse.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/client.ts` |  | `apps/web/src/lib/client.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/colors.ts` |  | `apps/web/src/lib/colors.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/config.ts` |  | `apps/web/src/lib/config.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/constants.ts` |  | `apps/web/src/lib/constants.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/country-codes.ts` |  | `apps/web/src/lib/country-codes.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/crypto.ts` |  | `apps/web/src/lib/crypto.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/csp.ts` |  | `apps/web/src/lib/csp.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/data.ts` |  | `apps/web/src/lib/data.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/date.ts` |  | `apps/web/src/lib/date.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/db.ts` |  | `apps/web/src/lib/db.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/fetch.ts` |  | `apps/web/src/lib/fetch.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/filters.ts` |  | `apps/web/src/lib/filters.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/flags.ts` |  | `apps/web/src/lib/flags.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/format.ts` |  | `apps/web/src/lib/format.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/generate.ts` |  | `apps/web/src/lib/generate.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/get-base-url.ts` |  | `apps/web/src/lib/get-base-url.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/kafka.ts` |  | `apps/web/src/lib/kafka.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/lang.ts` |  | `apps/web/src/lib/lang.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/params.ts` |  | `apps/web/src/lib/params.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/prisma.ts` |  | `apps/web/src/lib/prisma.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/recorder.ts` |  | `apps/web/src/lib/recorder.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/redis.ts` |  | `apps/web/src/lib/redis.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/replay.ts` |  | `apps/web/src/lib/replay.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/return-url.ts` |  | `apps/web/src/lib/return-url.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/search.ts` |  | `apps/web/src/lib/search.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/share.ts` |  | `apps/web/src/lib/share.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/sort.ts` |  | `apps/web/src/lib/sort.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/storage.ts` |  | `apps/web/src/lib/storage.ts` | mapping.md | no |
| shared | `apps/umami/src/lib/subscription.ts` |  | `apps/web/src/lib/subscription.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/types.ts` |  | `apps/web/src/lib/types.ts` | mapping.md | yes |
| shared | `apps/umami/src/lib/url.ts` |  | `apps/web/src/lib/url.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/annotation.ts` |  | `apps/web/src/queries/prisma/annotation.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/apiKey.ts` |  | `apps/web/src/queries/prisma/apiKey.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/board.ts` |  | `apps/web/src/queries/prisma/board.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/index.ts` |  | `apps/web/src/queries/prisma/index.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/link.ts` |  | `apps/web/src/queries/prisma/link.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/pixel.ts` |  | `apps/web/src/queries/prisma/pixel.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/report.ts` |  | `apps/web/src/queries/prisma/report.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/segment.ts` |  | `apps/web/src/queries/prisma/segment.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/session.ts` |  | `apps/web/src/queries/prisma/session.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/sessionReplay.ts` |  | `apps/web/src/queries/prisma/sessionReplay.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/share.ts` |  | `apps/web/src/queries/prisma/share.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/team.ts` |  | `apps/web/src/queries/prisma/team.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/teamUser.ts` |  | `apps/web/src/queries/prisma/teamUser.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/user.ts` |  | `apps/web/src/queries/prisma/user.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/prisma/website.ts` |  | `apps/web/src/queries/prisma/website.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/attribution/getAttribution.ts` |  | `apps/web/src/queries/sql/attribution/getAttribution.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/breakdown/getBreakdown.ts` |  | `apps/web/src/queries/sql/breakdown/getBreakdown.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataArraySeries.ts` |  | `apps/web/src/queries/sql/events/getEventDataArraySeries.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataById.ts` |  | `apps/web/src/queries/sql/events/getEventDataById.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataDateSeries.ts` |  | `apps/web/src/queries/sql/events/getEventDataDateSeries.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataEvents.ts` |  | `apps/web/src/queries/sql/events/getEventDataEvents.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataFields.ts` |  | `apps/web/src/queries/sql/events/getEventDataFields.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataNumericSeries.ts` |  | `apps/web/src/queries/sql/events/getEventDataNumericSeries.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataNumericStats.ts` |  | `apps/web/src/queries/sql/events/getEventDataNumericStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataPivot.ts` |  | `apps/web/src/queries/sql/events/getEventDataPivot.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataProperties.ts` |  | `apps/web/src/queries/sql/events/getEventDataProperties.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataPropertySeries.ts` |  | `apps/web/src/queries/sql/events/getEventDataPropertySeries.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataStats.ts` |  | `apps/web/src/queries/sql/events/getEventDataStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataUsage.ts` |  | `apps/web/src/queries/sql/events/getEventDataUsage.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventDataValues.ts` |  | `apps/web/src/queries/sql/events/getEventDataValues.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventExpandedMetrics.ts` |  | `apps/web/src/queries/sql/events/getEventExpandedMetrics.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventMetrics.ts` |  | `apps/web/src/queries/sql/events/getEventMetrics.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventStats.ts` |  | `apps/web/src/queries/sql/events/getEventStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getEventUsage.ts` |  | `apps/web/src/queries/sql/events/getEventUsage.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/getWebsiteEvents.ts` |  | `apps/web/src/queries/sql/events/getWebsiteEvents.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/saveEvent.ts` |  | `apps/web/src/queries/sql/events/saveEvent.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/saveEventData.ts` |  | `apps/web/src/queries/sql/events/saveEventData.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/events/saveRevenue.ts` |  | `apps/web/src/queries/sql/events/saveRevenue.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/funnels/getFunnel.ts` |  | `apps/web/src/queries/sql/funnels/getFunnel.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getActiveVisitors.ts` |  | `apps/web/src/queries/sql/getActiveVisitors.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getChannelExpandedMetrics.ts` |  | `apps/web/src/queries/sql/getChannelExpandedMetrics.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getChannelMetrics.ts` |  | `apps/web/src/queries/sql/getChannelMetrics.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getRealtimeActivity.ts` |  | `apps/web/src/queries/sql/getRealtimeActivity.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getRealtimeData.ts` |  | `apps/web/src/queries/sql/getRealtimeData.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getValues.ts` |  | `apps/web/src/queries/sql/getValues.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getWebsiteDateRange.ts` |  | `apps/web/src/queries/sql/getWebsiteDateRange.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getWebsiteListCharts.ts` |  | `apps/web/src/queries/sql/getWebsiteListCharts.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getWebsiteStats.ts` |  | `apps/web/src/queries/sql/getWebsiteStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/getWeeklyTraffic.ts` |  | `apps/web/src/queries/sql/getWeeklyTraffic.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/goals/getGoal.ts` |  | `apps/web/src/queries/sql/goals/getGoal.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/heatmap/extractHeatmapEvents.ts` |  | `apps/web/src/queries/sql/heatmap/extractHeatmapEvents.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/heatmap/getHeatmap.ts` |  | `apps/web/src/queries/sql/heatmap/getHeatmap.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/heatmap/saveHeatmapEvents.ts` |  | `apps/web/src/queries/sql/heatmap/saveHeatmapEvents.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/index.ts` |  | `apps/web/src/queries/sql/index.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/journeys/getJourney.ts` |  | `apps/web/src/queries/sql/journeys/getJourney.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/pageviews/getPageviewExpandedMetrics.ts` |  | `apps/web/src/queries/sql/pageviews/getPageviewExpandedMetrics.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/pageviews/getPageviewMetrics.ts` |  | `apps/web/src/queries/sql/pageviews/getPageviewMetrics.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/pageviews/getPageviewStats.ts` |  | `apps/web/src/queries/sql/pageviews/getPageviewStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/performance/getPerformance.ts` |  | `apps/web/src/queries/sql/performance/getPerformance.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/performance/getPerformanceChart.ts` |  | `apps/web/src/queries/sql/performance/getPerformanceChart.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/performance/getPerformanceMetrics.ts` |  | `apps/web/src/queries/sql/performance/getPerformanceMetrics.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/performance/getPerformanceStats.ts` |  | `apps/web/src/queries/sql/performance/getPerformanceStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/replays/getReplayChunks.ts` |  | `apps/web/src/queries/sql/replays/getReplayChunks.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/replays/getReplayDistinctIds.ts` |  | `apps/web/src/queries/sql/replays/getReplayDistinctIds.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/replays/getSessionReplays.ts` |  | `apps/web/src/queries/sql/replays/getSessionReplays.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/replays/saveRecording.ts` |  | `apps/web/src/queries/sql/replays/saveRecording.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/retention/getRetention.ts` |  | `apps/web/src/queries/sql/retention/getRetention.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/createSession.ts` |  | `apps/web/src/queries/sql/sessions/createSession.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getLinkedDistinctIds.ts` |  | `apps/web/src/queries/sql/sessions/getLinkedDistinctIds.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getLinkedSessionIds.ts` |  | `apps/web/src/queries/sql/sessions/getLinkedSessionIds.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionActivity.ts` |  | `apps/web/src/queries/sql/sessions/getSessionActivity.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionData.ts` |  | `apps/web/src/queries/sql/sessions/getSessionData.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataActivityStats.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataActivityStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataArraySeries.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataArraySeries.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataDateSeries.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataDateSeries.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataNumericSeries.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataNumericSeries.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataNumericStats.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataNumericStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataPivot.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataPivot.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataProperties.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataProperties.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataPropertySeries.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataPropertySeries.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataValues.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataValues.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionExpandedMetrics.ts` |  | `apps/web/src/queries/sql/sessions/getSessionExpandedMetrics.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionMetrics.ts` |  | `apps/web/src/queries/sql/sessions/getSessionMetrics.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getSessionStats.ts` |  | `apps/web/src/queries/sql/sessions/getSessionStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getWebsiteSession.ts` |  | `apps/web/src/queries/sql/sessions/getWebsiteSession.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getWebsiteSessions.ts` |  | `apps/web/src/queries/sql/sessions/getWebsiteSessions.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/getWebsiteSessionStats.ts` |  | `apps/web/src/queries/sql/sessions/getWebsiteSessionStats.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/saveSessionData.ts` |  | `apps/web/src/queries/sql/sessions/saveSessionData.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/saveSessionLink.ts` |  | `apps/web/src/queries/sql/sessions/saveSessionLink.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/tryClaimAnonymousSession.ts` |  | `apps/web/src/queries/sql/sessions/tryClaimAnonymousSession.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/sessions/updateSession.ts` |  | `apps/web/src/queries/sql/sessions/updateSession.ts` | mapping.md | yes |
| shared | `apps/umami/src/queries/sql/utm/getUTM.ts` |  | `apps/web/src/queries/sql/utm/getUTM.ts` | mapping.md | yes |
| shared | `apps/umami/src/store/app.ts` |  | `apps/web/src/store/app.ts` | mapping.md | no |
| shared | `apps/umami/src/store/replays.ts` |  | `apps/web/src/store/replays.ts` | mapping.md | no |
| shared | `apps/umami/src/store/version.ts` |  | `apps/web/src/store/version.ts` | mapping.md | no |
| route | `apps/umami/src/app/.well-known/vercel/flags/route.ts` | /.well-known/vercel/flags (GET) | `apps/web/src/routes/.well-known/vercel/flags/route.ts` | mapping.md#route-handlers | no |
| layout | `apps/umami/src/app/(main)/admin/layout.tsx` | /admin | `apps/web/src/app/(main)/admin/layout.tsx` | pages.md#layouts | no |
| layout | `apps/umami/src/app/(main)/layout.tsx` | / | `apps/web/src/app/(main)/layout.tsx` | pages.md#layouts | no |
| layout | `apps/umami/src/app/(main)/settings/layout.tsx` | /settings | `apps/web/src/app/(main)/settings/layout.tsx` | pages.md#layouts | no |
| layout | `apps/umami/src/app/(main)/websites/[websiteId]/layout.tsx` | /websites/:websiteId | `apps/web/src/app/(main)/websites/[websiteId]/layout.tsx` | pages.md#layouts | no |
| layout | `apps/umami/src/app/layout.tsx` | / | `apps/web/src/app/layout.tsx` | pages.md#layouts | no |
| layout | `apps/umami/src/app/share/[slug]/layout.tsx` | /share/:slug | `apps/web/src/app/share/[slug]/layout.tsx` | pages.md#layouts | no |
| page | `apps/umami/src/app/(main)/admin/security/page.tsx` | /admin/security | `apps/web/src/app/(main)/admin/security/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/admin/teams/[teamId]/page.tsx` | /admin/teams/:teamId | `apps/web/src/app/(main)/admin/teams/[teamId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/admin/teams/page.tsx` | /admin/teams | `apps/web/src/app/(main)/admin/teams/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/admin/users/[userId]/page.tsx` | /admin/users/:userId | `apps/web/src/app/(main)/admin/users/[userId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/admin/users/page.tsx` | /admin/users | `apps/web/src/app/(main)/admin/users/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/admin/websites/[websiteId]/page.tsx` | /admin/websites/:websiteId | `apps/web/src/app/(main)/admin/websites/[websiteId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/admin/websites/page.tsx` | /admin/websites | `apps/web/src/app/(main)/admin/websites/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/boards/[boardId]/design/page.tsx` | /boards/:boardId/design | `apps/web/src/app/(main)/boards/[boardId]/design/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/boards/[boardId]/edit/page.tsx` | /boards/:boardId/edit | `apps/web/src/app/(main)/boards/[boardId]/edit/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/boards/[boardId]/page.tsx` | /boards/:boardId | `apps/web/src/app/(main)/boards/[boardId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/boards/create/page.tsx` | /boards/create | `apps/web/src/app/(main)/boards/create/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/boards/page.tsx` | /boards | `apps/web/src/app/(main)/boards/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/console/[websiteId]/page.tsx` | /console/:websiteId | `apps/web/src/app/(main)/console/[websiteId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/dashboard/edit/page.tsx` | /dashboard/edit | `apps/web/src/app/(main)/dashboard/edit/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/dashboard/page.tsx` | /dashboard | `apps/web/src/app/(main)/dashboard/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/error.tsx` | / | `apps/web/src/app/(main)/error.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/links/[linkId]/edit/page.tsx` | /links/:linkId/edit | `apps/web/src/app/(main)/links/[linkId]/edit/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/links/[linkId]/page.tsx` | /links/:linkId | `apps/web/src/app/(main)/links/[linkId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/links/page.tsx` | /links | `apps/web/src/app/(main)/links/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/pixels/[pixelId]/edit/page.tsx` | /pixels/:pixelId/edit | `apps/web/src/app/(main)/pixels/[pixelId]/edit/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/pixels/[pixelId]/page.tsx` | /pixels/:pixelId | `apps/web/src/app/(main)/pixels/[pixelId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/pixels/page.tsx` | /pixels | `apps/web/src/app/(main)/pixels/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/settings/api-keys/page.tsx` | /settings/api-keys | `apps/web/src/app/(main)/settings/api-keys/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/settings/preferences/page.tsx` | /settings/preferences | `apps/web/src/app/(main)/settings/preferences/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/settings/profile/page.tsx` | /settings/profile | `apps/web/src/app/(main)/settings/profile/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/settings/security/page.tsx` | /settings/security | `apps/web/src/app/(main)/settings/security/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/settings/teams/[teamId]/page.tsx` | /settings/teams/:teamId | `apps/web/src/app/(main)/settings/teams/[teamId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/settings/teams/page.tsx` | /settings/teams | `apps/web/src/app/(main)/settings/teams/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/settings/websites/[websiteId]/page.tsx` | /settings/websites/:websiteId | `apps/web/src/app/(main)/settings/websites/[websiteId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/settings/websites/page.tsx` | /settings/websites | `apps/web/src/app/(main)/settings/websites/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/teams/page.tsx` | /teams | `apps/web/src/app/(main)/teams/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/page.tsx` | /websites/:websiteId/attribution | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/attribution/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/page.tsx` | /websites/:websiteId/breakdown | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/breakdown/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/page.tsx` | /websites/:websiteId/funnels | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/page.tsx` | /websites/:websiteId/goals | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/page.tsx` | /websites/:websiteId/heatmaps | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/page.tsx` | /websites/:websiteId/journeys | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/journeys/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/page.tsx` | /websites/:websiteId/performance | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/performance/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/page.tsx` | /websites/:websiteId/retention | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/retention/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/page.tsx` | /websites/:websiteId/revenue | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/page.tsx` | /websites/:websiteId/utm | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/utm/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/@modal/(.)replays/[sessionId]/page.tsx` | /websites/:websiteId/replays/:sessionId | `apps/web/src/app/(main)/websites/[websiteId]/@modal/(.)replays/[sessionId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/@modal/(.)sessions/[sessionId]/page.tsx` | /websites/:websiteId/sessions/:sessionId | `apps/web/src/app/(main)/websites/[websiteId]/@modal/(.)sessions/[sessionId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/page.tsx` | /websites/:websiteId/cohorts | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/compare/page.tsx` | /websites/:websiteId/compare | `apps/web/src/app/(main)/websites/[websiteId]/compare/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/errors/[issueId]/page.tsx` | /websites/:websiteId/errors/:issueId | `apps/web/src/app/(main)/websites/[websiteId]/errors/[issueId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/errors/page.tsx` | /websites/:websiteId/errors | `apps/web/src/app/(main)/websites/[websiteId]/errors/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/events/page.tsx` | /websites/:websiteId/events | `apps/web/src/app/(main)/websites/[websiteId]/events/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/page.tsx` | /websites/:websiteId/google-ads | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/page.tsx` | /websites/:websiteId | `apps/web/src/app/(main)/websites/[websiteId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/page.tsx` | /websites/:websiteId/realtime | `apps/web/src/app/(main)/websites/[websiteId]/realtime/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/page.tsx` | /websites/:websiteId/replays/:replayId | `apps/web/src/app/(main)/websites/[websiteId]/replays/[replayId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/replays/page.tsx` | /websites/:websiteId/replays | `apps/web/src/app/(main)/websites/[websiteId]/replays/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/search-console/page.tsx` | /websites/:websiteId/search-console | `apps/web/src/app/(main)/websites/[websiteId]/search-console/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/segments/page.tsx` | /websites/:websiteId/segments | `apps/web/src/app/(main)/websites/[websiteId]/segments/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/[sessionId]/page.tsx` | /websites/:websiteId/sessions/:sessionId | `apps/web/src/app/(main)/websites/[websiteId]/sessions/[sessionId]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/page.tsx` | /websites/:websiteId/sessions | `apps/web/src/app/(main)/websites/[websiteId]/sessions/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/settings/page.tsx` | /websites/:websiteId/settings | `apps/web/src/app/(main)/websites/[websiteId]/settings/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/(main)/websites/page.tsx` | /websites | `apps/web/src/app/(main)/websites/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/login/page.tsx` | /login | `apps/web/src/app/login/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/login/two-factor/page.tsx` | /login/two-factor | `apps/web/src/app/login/two-factor/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/logout/page.tsx` | /logout | `apps/web/src/app/logout/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/not-found.tsx` | / | `apps/web/src/app/not-found.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/page.tsx` | / | `apps/web/src/app/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/share/[slug]/[[...path]]/page.tsx` | /share/:slug/*path? | `apps/web/src/app/share/[slug]/[[...path]]/page.tsx` | pages.md#pages | no |
| page | `apps/umami/src/app/sso/page.tsx` | /sso | `apps/web/src/app/sso/page.tsx` | pages.md#pages | no |

## Guided steps

- `apps/umami/src/app/(main)/admin/AdminLayout.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/admin/teams/AdminTeamsTable.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/(main)/admin/users/UsersTable.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/(main)/admin/websites/AdminWebsitesTable.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/(main)/App.tsx`: reads process.env.cloudUrl, process.env.basePath, process.env.selfTrack, process.env.selfRecord, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/script: mapping.md#nextnavigation-nextlink-and-friends; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/console/[websiteId]/TestConsolePage.tsx`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/script: mapping.md#nextnavigation-nextlink-and-friends; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/links/LinksUpgradePlaceholder.tsx`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/teams/[teamId]/TeamManage.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/(main)/teams/TeamLeaveButton.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/(main)/UpdateNotice.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/HeatmapsPage.tsx`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/Revenue.tsx`: reads process.env.defaultCurrency, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/useBoardRevenueCurrency.ts`: reads process.env.defaultCurrency, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsPage.tsx`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplaysPage.tsx`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsolePage.tsx`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfileModal.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/ShareEditForm.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteReplaySettings.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteTrackingCode.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/login/LoginForm.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/login/LoginPage.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/login/two-factor/LoginTwoFactorPage.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/logout/LogoutPage.tsx`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/share/[slug]/[[...path]]/SharePage.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/share/ShareProvider.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/sso/SSOPage.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/common/Link.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/link: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/common/TypeIcon.tsx`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/queries/useAdsConnectionsQuery.ts`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/queries/useGoogleAdsQuery.ts`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/queries/useSearchConsoleQuery.ts`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/queries/useTwoFactorVerifyMutation.ts`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/useCountryNames.ts`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/useLanguageNames.ts`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/useLocale.ts`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/useNavigation.ts`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/input/ExportButton.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/input/ProfileButton.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/input/TeamsButton.tsx`: reads process.env.cloudMode, process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/input/UserButton.tsx`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/metrics/WorldMap.tsx`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/share/SharedSharesTable.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/share/SimpleShareEditForm.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/lib/api-url.ts`: reads process.env.apiUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/lib/constants.ts`: reads process.env.currentVersion, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/store/app.ts`: reads process.env.defaultLocale, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/.well-known/vercel/flags/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(main)/admin/layout.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/layout.tsx`: a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/layout.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/layout.tsx`: a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/layout.tsx`: imports next/font/google: services.md; imports next/headers: pages.md; imports next/server: mapping.md#route-handlers; a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports generateMetadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/share/[slug]/layout.tsx`: a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts
- `apps/umami/src/app/(main)/admin/security/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/admin/teams/[teamId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/admin/teams/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/admin/users/[userId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/admin/users/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/admin/websites/[websiteId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/admin/websites/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/boards/[boardId]/design/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/boards/[boardId]/edit/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/boards/[boardId]/page.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/boards/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/console/[websiteId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/dashboard/edit/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/dashboard/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/links/[linkId]/edit/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/links/[linkId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/links/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/pixels/[pixelId]/edit/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/pixels/[pixelId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/pixels/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/api-keys/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/preferences/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/profile/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/security/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/teams/[teamId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/teams/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/websites/[websiteId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/websites/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/teams/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/compare/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/errors/[issueId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/errors/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/events/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/page.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/realtime/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/replays/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/search-console/page.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/segments/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/[sessionId]/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/login/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/login/two-factor/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/logout/page.tsx`: exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/page.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends

## Files no entry reaches

No route, page or entry imports them, and migrate carries none: port each, or drop it on purpose.

### public: move the folder to the project and serve it with staticFiles(), never link it: services.md#files-no-route-reaches

- `apps/umami/public/`: 496 file(s)

### framework: a file Next.js runs itself, or a middleware a build copies in place: services.md#files-no-route-reaches

- `apps/umami/docker/proxy.ts`
- `apps/umami/src/instrumentation.ts`

### database: migrations and their config: services.md#build-time-database-migrations

- `apps/umami/db/clickhouse/migrations/01_edit_keys.sql`
- `apps/umami/db/clickhouse/migrations/02_add_visit_id.sql`
- `apps/umami/db/clickhouse/migrations/03_session_data.sql`
- `apps/umami/db/clickhouse/migrations/04_add_tag.sql`
- `apps/umami/db/clickhouse/migrations/05_add_utm_clid.sql`
- `apps/umami/db/clickhouse/migrations/06_update_subdivision.sql`
- `apps/umami/db/clickhouse/migrations/07_add_distinct_id.sql`
- `apps/umami/db/clickhouse/migrations/08_update_hostname_view.sql`
- `apps/umami/db/clickhouse/migrations/09_add_performance.sql`
- `apps/umami/db/clickhouse/migrations/10_add_session_replay.sql`
- `apps/umami/db/clickhouse/migrations/11_add_event_session_data_pivot.sql`
- `apps/umami/db/clickhouse/migrations/12_add_heatmap.sql`
- `apps/umami/db/clickhouse/migrations/13_add_session_link.sql`
- `apps/umami/db/clickhouse/migrations/14_add_performance_projections.sql`
- `apps/umami/db/clickhouse/migrations/16_add_error_tracking.sql`
- `apps/umami/db/clickhouse/migrations/17_drop_revenue_view.sql`
- `apps/umami/db/clickhouse/migrations/18_add_session_replay_projection.sql`
- `apps/umami/db/clickhouse/schema.sql`
- `apps/umami/db/postgresql/data-migrations/convert-utm-clid-columns.sql`
- `apps/umami/db/postgresql/data-migrations/populate-revenue-table.sql`
- `apps/umami/generated/prisma/client.js`
- `apps/umami/generated/prisma/client.js.map`
- `apps/umami/prisma.config.ts`
- `apps/umami/prisma/migrations/01_init/migration.sql`
- `apps/umami/prisma/migrations/02_report_schema_session_data/migration.sql`
- `apps/umami/prisma/migrations/03_metric_performance_index/migration.sql`
- `apps/umami/prisma/migrations/04_team_redesign/migration.sql`
- `apps/umami/prisma/migrations/05_add_visit_id/migration.sql`
- `apps/umami/prisma/migrations/06_session_data/migration.sql`
- `apps/umami/prisma/migrations/07_add_tag/migration.sql`
- `apps/umami/prisma/migrations/08_add_utm_clid/migration.sql`
- `apps/umami/prisma/migrations/09_update_hostname_region/migration.sql`
- `apps/umami/prisma/migrations/10_add_distinct_id/migration.sql`
- `apps/umami/prisma/migrations/11_add_segment/migration.sql`
- `apps/umami/prisma/migrations/12_update_report_parameter/migration.sql`
- `apps/umami/prisma/migrations/13_add_revenue/migration.sql`
- `apps/umami/prisma/migrations/14_add_link_and_pixel/migration.sql`
- `apps/umami/prisma/migrations/15_add_share/migration.sql`
- `apps/umami/prisma/migrations/16_boards/migration.sql`
- `apps/umami/prisma/migrations/17_remove_duplicate_key/migration.sql`
- `apps/umami/prisma/migrations/18_add_performance/migration.sql`
- `apps/umami/prisma/migrations/19_add_session_replay/migration.sql`
- `apps/umami/prisma/migrations/20_add_heatmap/migration.sql`
- `apps/umami/prisma/migrations/21_add_session_link/migration.sql`
- `apps/umami/prisma/migrations/22_add_2fa/migration.sql`
- `apps/umami/prisma/migrations/23_update_session_data/migration.sql`
- `apps/umami/prisma/migrations/24_lowercase_username/migration.sql`
- `apps/umami/prisma/migrations/25_add_annotation/migration.sql`
- `apps/umami/prisma/migrations/26_add_api_key/migration.sql`
- `apps/umami/prisma/migrations/27_add_error_tracking/migration.sql`
- `apps/umami/prisma/migrations/migration_lock.toml`
- `apps/umami/prisma/schema.prisma`
- `apps/umami/src/generated/prisma/browser.ts`
- `apps/umami/src/generated/prisma/internal/prismaNamespaceBrowser.ts`

### test: a test: move it with what it tests, or with the oracle: oracle.md

- `apps/umami/docker-compose.test.yml`
- `apps/umami/src/app/(main)/admin/teams/AdminTeamsTable.test.tsx`
- `apps/umami/src/app/(main)/boards/boardComponentRegistry.test.ts`
- `apps/umami/src/app/(main)/boards/eventPropertyConfig.test.ts`
- `apps/umami/src/app/(main)/error.test.tsx`
- `apps/umami/src/app/(main)/MobileNav.test.tsx`
- `apps/umami/src/app/(main)/settings/profile/ProfileSettings.test.tsx`
- `apps/umami/src/app/(main)/settings/security/PasswordEditForm.test.tsx`
- `apps/umami/src/app/(main)/settings/security/UserSecurityPage.test.tsx`
- `apps/umami/src/app/(main)/TopNav.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/AttributionPage.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/format.test.ts`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelExpandedView.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalExpandedView.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/Journey.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/JourneysPage.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/Retention.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationsModal.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/compare/CompareTables.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsPage.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentEditForm.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfile.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/SharesTable.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteChart.test.tsx`
- `apps/umami/src/app/login/two-factor/LoginTwoFactorPage.test.tsx`
- `apps/umami/src/app/page.test.tsx`
- `apps/umami/src/app/share/[slug]/[[...path]]/SharePage.test.tsx`
- `apps/umami/src/components/charts/BarChart.test.tsx`
- `apps/umami/src/components/common/DataGrid.test.tsx`
- `apps/umami/src/components/common/DateDisplay.test.tsx`
- `apps/umami/src/components/common/Empty.test.tsx`
- `apps/umami/src/components/common/FilterRecord.test.tsx`
- `apps/umami/src/components/common/OtpInput.test.tsx`
- `apps/umami/src/components/common/TypeIcon.test.tsx`
- `apps/umami/src/components/hooks/queries/useAnalyticsQuery.test.ts`
- `apps/umami/src/components/hooks/queries/usePropertyEventParams.test.ts`
- `apps/umami/src/components/hooks/useApi.test.ts`
- `apps/umami/src/components/hooks/useBarDrillDown.test.ts`
- `apps/umami/src/components/hooks/useDateParameters.test.ts`
- `apps/umami/src/components/hooks/useDateRange.test.ts`
- `apps/umami/src/components/hooks/useFields.test.ts`
- `apps/umami/src/components/hooks/useFilterParameters.test.ts`
- `apps/umami/src/components/hooks/useFilters.test.ts`
- `apps/umami/src/components/hooks/useFormat.test.ts`
- `apps/umami/src/components/hooks/useLocale.test.ts`
- `apps/umami/src/components/hooks/useReducedMotion.test.tsx`
- `apps/umami/src/components/hooks/useSubscription.test.ts`
- `apps/umami/src/components/input/FieldFilters.test.tsx`
- `apps/umami/src/components/input/FilterEditForm.test.tsx`
- `apps/umami/src/components/input/LookupField.test.tsx`
- `apps/umami/src/components/input/MenuButton.test.tsx`
- `apps/umami/src/components/input/UserButton.test.tsx`
- `apps/umami/src/components/input/WebsiteSelect.test.tsx`
- `apps/umami/src/components/input/WebsiteValueComboBox.test.tsx`
- `apps/umami/src/components/metrics/DatePickerForm.test.tsx`
- `apps/umami/src/components/metrics/MetricLabel.test.tsx`
- `apps/umami/src/components/metrics/reducedMotion.test.tsx`
- `apps/umami/src/components/modals/PasswordChangeRequiredModal.test.tsx`
- `apps/umami/src/components/property-data/getPropertyTableData.test.ts`
- `apps/umami/src/lib/analytics-query.test.ts`
- `apps/umami/src/lib/analytics-routes.test.ts`
- `apps/umami/src/lib/analytics-schema.test.ts`
- `apps/umami/src/lib/api-key.test.ts`
- `apps/umami/src/lib/api-url.test.ts`
- `apps/umami/src/lib/auth.test.ts`
- `apps/umami/src/lib/boardComponentCompatibility.test.ts`
- `apps/umami/src/lib/boards.test.ts`
- `apps/umami/src/lib/charts.test.ts`
- `apps/umami/src/lib/clickhouse.test.ts`
- `apps/umami/src/lib/collection-session.test.ts`
- `apps/umami/src/lib/colors.test.ts`
- `apps/umami/src/lib/constants.test.ts`
- `apps/umami/src/lib/crypto.test.ts`
- `apps/umami/src/lib/data.test.ts`
- `apps/umami/src/lib/date.test.ts`
- `apps/umami/src/lib/db.test.ts`
- `apps/umami/src/lib/detect.test.ts`
- `apps/umami/src/lib/entity.test.ts`
- `apps/umami/src/lib/errors/collect.test.ts`
- `apps/umami/src/lib/filters.test.ts`
- `apps/umami/src/lib/flags.test.ts`
- `apps/umami/src/lib/format.test.ts`
- `apps/umami/src/lib/generate.test.ts`
- `apps/umami/src/lib/get-base-url.test.ts`
- `apps/umami/src/lib/ip.test.ts`
- `apps/umami/src/lib/jwt.test.ts`
- `apps/umami/src/lib/lang.test.ts`
- `apps/umami/src/lib/load.test.ts`
- `apps/umami/src/lib/match-configured-path.test.ts`
- `apps/umami/src/lib/mcp/auth.test.ts`
- `apps/umami/src/lib/mcp/dispatch.test.ts`
- `apps/umami/src/lib/params.test.ts`
- `apps/umami/src/lib/password.test.ts`
- `apps/umami/src/lib/prisma.test.ts`
- `apps/umami/src/lib/recorder.test.ts`
- `apps/umami/src/lib/replay.test.ts`
- `apps/umami/src/lib/request.test.ts`
- `apps/umami/src/lib/response.test.ts`
- `apps/umami/src/lib/saved-analytics-routes.test.ts`
- `apps/umami/src/lib/schema.test.ts`
- `apps/umami/src/lib/search.test.ts`
- `apps/umami/src/lib/session.test.ts`
- `apps/umami/src/lib/share.test.ts`
- `apps/umami/src/lib/sort.test.ts`
- `apps/umami/src/lib/subscription.test.ts`
- `apps/umami/src/lib/two-factor/backup-codes.test.ts`
- `apps/umami/src/lib/two-factor/crypto.test.ts`
- `apps/umami/src/lib/two-factor/rate-limit.test.ts`
- `apps/umami/src/lib/two-factor/replay-prevention.test.ts`
- `apps/umami/src/lib/two-factor/totp.test.ts`
- `apps/umami/src/lib/url.test.ts`
- `apps/umami/src/lib/utils.test.ts`
- `apps/umami/src/openapi/compatibility-routing.test.ts`
- `apps/umami/src/openapi/field-descriptions.test.ts`
- `apps/umami/src/permissions/board.test.ts`
- `apps/umami/src/permissions/entity.test.ts`
- `apps/umami/src/permissions/link.test.ts`
- `apps/umami/src/permissions/pixel.test.ts`
- `apps/umami/src/permissions/report.test.ts`
- `apps/umami/src/permissions/share.test.ts`
- `apps/umami/src/permissions/team.test.ts`
- `apps/umami/src/permissions/website.test.ts`
- `apps/umami/src/queries/prisma/link.test.ts`
- `apps/umami/src/queries/prisma/pixel.test.ts`
- `apps/umami/src/queries/prisma/team.test.ts`
- `apps/umami/src/queries/prisma/user.test.ts`
- `apps/umami/src/queries/prisma/website.test.ts`
- `apps/umami/src/queries/sql/attribution/getAttribution.test.ts`
- `apps/umami/src/queries/sql/events/getWebsiteEvents.test.ts`
- `apps/umami/src/queries/sql/events/getWebsiteEventStats.test.ts`
- `apps/umami/src/queries/sql/events/saveEvent.test.ts`
- `apps/umami/src/queries/sql/events/saveRevenue.test.ts`
- `apps/umami/src/queries/sql/funnels/getFunnel.test.ts`
- `apps/umami/src/queries/sql/getChannelExpandedMetrics.test.ts`
- `apps/umami/src/queries/sql/getChannelMetrics.test.ts`
- `apps/umami/src/queries/sql/getValues.test.ts`
- `apps/umami/src/queries/sql/getWebsiteListCharts.test.ts`
- `apps/umami/src/queries/sql/getWebsiteStats.test.ts`
- `apps/umami/src/queries/sql/goals/getGoal.test.ts`
- `apps/umami/src/queries/sql/heatmap/getHeatmap.test.ts`
- `apps/umami/src/queries/sql/pageviews/getPageviewExpandedMetrics.test.ts`
- `apps/umami/src/queries/sql/performance/getPerformance.test.ts`
- `apps/umami/src/queries/sql/replays/getReplayDistinctIds.test.ts`
- `apps/umami/src/queries/sql/revenue/revenueFilters.test.ts`
- `apps/umami/src/queries/sql/sessions/getSessionMetrics.test.ts`
- `apps/umami/src/queries/sql/sessions/saveSessionData.test.ts`
- `apps/umami/src/queries/sql/sessions/tryClaimAnonymousSession.test.ts`
- `apps/umami/src/store/app.test.ts`
- `apps/umami/src/store/cache.test.ts`
- `apps/umami/src/store/dashboard.test.ts`
- `apps/umami/src/store/replays.test.ts`
- `apps/umami/src/store/version.test.ts`
- `apps/umami/src/store/websites.test.ts`
- `apps/umami/src/test/msw/handlers.ts`
- `apps/umami/src/test/msw/server.ts`
- `apps/umami/src/test/navigation.ts`
- `apps/umami/src/test/render.tsx`
- `apps/umami/src/test/setup.ts`
- `apps/umami/src/test/test-utils.tsx`
- `apps/umami/src/test/vitest.d.ts`
- `apps/umami/src/tracker/index.test.ts`
- `apps/umami/src/tracker/popstate-hash.test.ts`
- `apps/umami/src/tracker/popstate.test.ts`
- `apps/umami/tests/api/account.spec.ts`
- `apps/umami/tests/api/admin.spec.ts`
- `apps/umami/tests/api/analytics.spec.ts`
- `apps/umami/tests/api/annotations.spec.ts`
- `apps/umami/tests/api/auth.spec.ts`
- `apps/umami/tests/api/boards.spec.ts`
- `apps/umami/tests/api/client.ts`
- `apps/umami/tests/api/collection.spec.ts`
- `apps/umami/tests/api/docker/clickhouse-init/00-create-db.sql`
- `apps/umami/tests/api/errors.spec.ts`
- `apps/umami/tests/api/event-data.spec.ts`
- `apps/umami/tests/api/fixtures.ts`
- `apps/umami/tests/api/global-setup.ts`
- `apps/umami/tests/api/helpers/auth.ts`
- `apps/umami/tests/api/helpers/constants.ts`
- `apps/umami/tests/api/helpers/dates.ts`
- `apps/umami/tests/api/helpers/entities.ts`
- `apps/umami/tests/api/helpers/totp.ts`
- `apps/umami/tests/api/links.spec.ts`
- `apps/umami/tests/api/mcp.spec.ts`
- `apps/umami/tests/api/oracle-http.spec.ts`
- `apps/umami/tests/api/paths.ts`
- `apps/umami/tests/api/pixels.spec.ts`
- `apps/umami/tests/api/replays.spec.ts`
- `apps/umami/tests/api/report-migration.spec.ts`
- `apps/umami/tests/api/reports.spec.ts`
- `apps/umami/tests/api/revenue.spec.ts`
- `apps/umami/tests/api/seed/dataset.ts`
- `apps/umami/tests/api/seed/ids.ts`
- `apps/umami/tests/api/seed/ingest.ts`
- `apps/umami/tests/api/seed/setup.ts`
- `apps/umami/tests/api/seed/state.ts`
- `apps/umami/tests/api/segments.spec.ts`
- `apps/umami/tests/api/session-data.spec.ts`
- `apps/umami/tests/api/sessions.spec.ts`
- `apps/umami/tests/api/shares.spec.ts`
- `apps/umami/tests/api/system.spec.ts`
- `apps/umami/tests/api/teams.spec.ts`
- `apps/umami/tests/api/tsconfig.json`
- `apps/umami/tests/api/two-factor.spec.ts`
- `apps/umami/tests/api/users.spec.ts`
- `apps/umami/tests/api/websites.spec.ts`

### config: a config or build file: port its setting or drop it: tooling.md

- `apps/umami/app.json`
- `apps/umami/biome.json`
- `apps/umami/docker-compose.yml`
- `apps/umami/Dockerfile`
- `apps/umami/netlify.toml`
- `apps/umami/package.components.json`
- `apps/umami/playwright.api.config.ts`
- `apps/umami/postcss.config.js`
- `apps/umami/rollup.recorder.config.js`
- `apps/umami/rollup.tracker.config.js`
- `apps/umami/tsup.config.js`
- `apps/umami/vercel.json`
- `apps/umami/vitest.config.ts`

### source: code no entry imports: port it with what uses it, or drop it: services.md#files-no-route-reaches

- `apps/umami/scripts/build-geo.js`
- `apps/umami/scripts/build-prisma-client.js`
- `apps/umami/scripts/bump-components.js`
- `apps/umami/scripts/check-db.js`
- `apps/umami/scripts/check-env.js`
- `apps/umami/scripts/check-missing-messages.js`
- `apps/umami/scripts/check-openapi.ts`
- `apps/umami/scripts/download-country-names.js`
- `apps/umami/scripts/download-language-names.js`
- `apps/umami/scripts/generate-api-client.ts`
- `apps/umami/scripts/generate-openapi-contracts.ts`
- `apps/umami/scripts/generate-openapi.ts`
- `apps/umami/scripts/postbuild.js`
- `apps/umami/scripts/seed-data.ts`
- `apps/umami/scripts/seed/distributions/devices.ts`
- `apps/umami/scripts/seed/distributions/geographic.ts`
- `apps/umami/scripts/seed/distributions/referrers.ts`
- `apps/umami/scripts/seed/distributions/temporal.ts`
- `apps/umami/scripts/seed/generators/events.ts`
- `apps/umami/scripts/seed/generators/revenue.ts`
- `apps/umami/scripts/seed/generators/sessions.ts`
- `apps/umami/scripts/seed/index.ts`
- `apps/umami/scripts/seed/sites/blog.ts`
- `apps/umami/scripts/seed/sites/saas.ts`
- `apps/umami/scripts/seed/utils.ts`
- `apps/umami/scripts/start-env.js`
- `apps/umami/scripts/telemetry.js`
- `apps/umami/scripts/test-api.ts`
- `apps/umami/scripts/update-tracker.js`
- `apps/umami/src/app/(main)/admin/users/UserDeleteButton.tsx`
- `apps/umami/src/app/(main)/admin/websites/[websiteId]/AdminWebsitePage.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardShareButton.tsx`
- `apps/umami/src/app/(main)/settings/profile/ProfileHeader.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsMetricsBar.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/ShareEditButton.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteMenu.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteTabs.tsx`
- `apps/umami/src/app/api/websites/[websiteId]/analytics-schema.ts`
- `apps/umami/src/app/api/websites/request-schema.ts`
- `apps/umami/src/app/api/websites/response-schema.ts`
- `apps/umami/src/components/input/BounceFilter.tsx`
- `apps/umami/src/components/input/PanelButton.tsx`
- `apps/umami/src/components/input/RefreshButton.tsx`
- `apps/umami/src/components/input/SegmentSaveButton.tsx`
- `apps/umami/src/components/input/SettingsButton.tsx`
- `apps/umami/src/components/svg/Calendar.tsx`
- `apps/umami/src/components/svg/Clock.tsx`
- `apps/umami/src/components/svg/Globe.tsx`
- `apps/umami/src/components/svg/Link.tsx`
- `apps/umami/src/components/svg/Moon.tsx`
- `apps/umami/src/components/svg/Sun.tsx`
- `apps/umami/src/declaration.d.ts`
- `apps/umami/src/i18n/request.ts`
- `apps/umami/src/lib/analytics-schema.ts`
- `apps/umami/src/lib/api-key.ts`
- `apps/umami/src/lib/auth.ts`
- `apps/umami/src/lib/collection-session.ts`
- `apps/umami/src/lib/cors.ts`
- `apps/umami/src/lib/detect.ts`
- `apps/umami/src/lib/entity.ts`
- `apps/umami/src/lib/errors/access.ts`
- `apps/umami/src/lib/errors/collect.ts`
- `apps/umami/src/lib/errors/contracts.ts`
- `apps/umami/src/lib/errors/metrics.ts`
- `apps/umami/src/lib/errors/normalize.ts`
- `apps/umami/src/lib/errors/schema.ts`
- `apps/umami/src/lib/ip.ts`
- `apps/umami/src/lib/jwt.ts`
- `apps/umami/src/lib/load.ts`
- `apps/umami/src/lib/match-configured-path.ts`
- `apps/umami/src/lib/mcp/auth.ts`
- `apps/umami/src/lib/mcp/dispatch.ts`
- `apps/umami/src/lib/password.ts`
- `apps/umami/src/lib/react.ts`
- `apps/umami/src/lib/request.ts`
- `apps/umami/src/lib/response.ts`
- `apps/umami/src/lib/schema.ts`
- `apps/umami/src/lib/two-factor/backup-codes.ts`
- `apps/umami/src/lib/two-factor/crypto.ts`
- `apps/umami/src/lib/two-factor/policy.ts`
- `apps/umami/src/lib/two-factor/rate-limit.ts`
- `apps/umami/src/lib/two-factor/replay-prevention.ts`
- `apps/umami/src/lib/two-factor/totp.ts`
- `apps/umami/src/lib/utils.ts`
- `apps/umami/src/openapi/contracts.ts`
- `apps/umami/src/openapi/coverage.ts`
- `apps/umami/src/openapi/discover.ts`
- `apps/umami/src/openapi/document.ts`
- `apps/umami/src/openapi/field-descriptions.ts`
- `apps/umami/src/openapi/infer.ts`
- `apps/umami/src/openapi/operation-descriptions.ts`
- `apps/umami/src/openapi/operation-ids.ts`
- `apps/umami/src/openapi/operation.ts`
- `apps/umami/src/openapi/schemas.ts`
- `apps/umami/src/openapi/security.ts`
- `apps/umami/src/openapi/serialize.ts`
- `apps/umami/src/openapi/source-analysis.ts`
- `apps/umami/src/permissions/board.ts`
- `apps/umami/src/permissions/entity.ts`
- `apps/umami/src/permissions/index.ts`
- `apps/umami/src/permissions/link.ts`
- `apps/umami/src/permissions/pixel.ts`
- `apps/umami/src/permissions/report.ts`
- `apps/umami/src/permissions/share.ts`
- `apps/umami/src/permissions/team.ts`
- `apps/umami/src/permissions/user.ts`
- `apps/umami/src/permissions/website.ts`
- `apps/umami/src/queries/sql/errors/query.ts`
- `apps/umami/src/queries/sql/errors/store.ts`
- `apps/umami/src/queries/sql/events/getEventData.ts`
- `apps/umami/src/queries/sql/events/getWebsiteEventStats.ts`
- `apps/umami/src/queries/sql/revenue/getRevenueChart.ts`
- `apps/umami/src/queries/sql/revenue/getRevenueMetrics.ts`
- `apps/umami/src/queries/sql/revenue/getRevenueSessions.ts`
- `apps/umami/src/queries/sql/revenue/getRevenueStats.ts`
- `apps/umami/src/queries/sql/revenue/importedRevenue.ts`
- `apps/umami/src/recorder/index.js`
- `apps/umami/src/store/cache.ts`
- `apps/umami/src/store/dashboard.ts`
- `apps/umami/src/store/websites.ts`
- `apps/umami/src/tracker/error-utils.d.ts`
- `apps/umami/src/tracker/error-utils.ts`
- `apps/umami/src/tracker/errors.d.ts`
- `apps/umami/src/tracker/errors.ts`
- `apps/umami/src/tracker/index.d.ts`
- `apps/umami/src/tracker/index.ts`
- `apps/umami/src/types/react-zen.d.ts`

### other: port it or drop it: services.md#files-no-route-reaches

- `apps/umami/podman/env.sample`
- `apps/umami/podman/install-systemd-user-service`
- `apps/umami/podman/podman-compose.yml`
- `apps/umami/podman/umami.service`
- `apps/umami/scripts/start-docker.sh`
- `apps/umami/src/assets/add-user.svg`
- `apps/umami/src/assets/bar-chart.svg`
- `apps/umami/src/assets/bars.svg`
- `apps/umami/src/assets/bolt.svg`
- `apps/umami/src/assets/bookmark.svg`
- `apps/umami/src/assets/change.svg`
- `apps/umami/src/assets/compare.svg`
- `apps/umami/src/assets/dashboard.svg`
- `apps/umami/src/assets/download.svg`
- `apps/umami/src/assets/expand.svg`
- `apps/umami/src/assets/export.svg`
- `apps/umami/src/assets/flag.svg`
- `apps/umami/src/assets/funnel.svg`
- `apps/umami/src/assets/gear.svg`
- `apps/umami/src/assets/lightbulb.svg`
- `apps/umami/src/assets/lightning.svg`
- `apps/umami/src/assets/location.svg`
- `apps/umami/src/assets/lock.svg`
- `apps/umami/src/assets/logo-white.svg`
- `apps/umami/src/assets/logo.svg`
- `apps/umami/src/assets/magnet.svg`
- `apps/umami/src/assets/money.svg`
- `apps/umami/src/assets/network.svg`
- `apps/umami/src/assets/nodes.svg`
- `apps/umami/src/assets/overview.svg`
- `apps/umami/src/assets/path.svg`
- `apps/umami/src/assets/profile.svg`
- `apps/umami/src/assets/pushpin.svg`
- `apps/umami/src/assets/redo.svg`
- `apps/umami/src/assets/reports.svg`
- `apps/umami/src/assets/security.svg`
- `apps/umami/src/assets/speaker.svg`
- `apps/umami/src/assets/switch.svg`
- `apps/umami/src/assets/tag.svg`
- `apps/umami/src/assets/target.svg`
- `apps/umami/src/assets/visitor.svg`
- `apps/umami/src/assets/website.svg`
