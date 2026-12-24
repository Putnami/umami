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

| Kind | File | URL | Putnami | Rule | Modules | Ported |
|---|---|---|---|---|---|---|
| shared | `apps/umami/src/app/(main)/admin/AdminLayout.tsx` |  | `apps/web/src/app/(main)/admin/AdminLayout.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/admin/AdminNav.tsx` |  | `apps/web/src/app/(main)/admin/AdminNav.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/admin/security/AdminSecurityPage.tsx` |  | `apps/web/src/app/(main)/admin/security/AdminSecurityPage.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/admin/teams/[teamId]/AdminTeamPage.tsx` |  | `apps/web/src/app/(main)/admin/teams/[teamId]/AdminTeamPage.tsx` | mapping.md | 371 | no |
| shared | `apps/umami/src/app/(main)/admin/teams/AdminTeamsDataTable.tsx` |  | `apps/web/src/app/(main)/admin/teams/AdminTeamsDataTable.tsx` | mapping.md | 357 | no |
| shared | `apps/umami/src/app/(main)/admin/teams/AdminTeamsPage.tsx` |  | `apps/web/src/app/(main)/admin/teams/AdminTeamsPage.tsx` | mapping.md | 363 | no |
| shared | `apps/umami/src/app/(main)/admin/teams/AdminTeamsTable.tsx` |  | `apps/web/src/app/(main)/admin/teams/AdminTeamsTable.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserEditForm.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserEditForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserHeader.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserHeader.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserPage.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserPage.tsx` | mapping.md | 365 | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserProvider.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserProvider.tsx` | mapping.md | 48 | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserSettings.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserSettings.tsx` | mapping.md | 361 | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserTwoFactorSettings.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserTwoFactorSettings.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserWebsites.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserWebsites.tsx` | mapping.md | 355 | no |
| shared | `apps/umami/src/app/(main)/admin/users/UserAddButton.tsx` |  | `apps/web/src/app/(main)/admin/users/UserAddButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/admin/users/UserAddForm.tsx` |  | `apps/web/src/app/(main)/admin/users/UserAddForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/admin/users/UserDeleteForm.tsx` |  | `apps/web/src/app/(main)/admin/users/UserDeleteForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/admin/users/UsersDataTable.tsx` |  | `apps/web/src/app/(main)/admin/users/UsersDataTable.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/admin/users/UsersPage.tsx` |  | `apps/web/src/app/(main)/admin/users/UsersPage.tsx` | mapping.md | 361 | no |
| shared | `apps/umami/src/app/(main)/admin/users/UsersTable.tsx` |  | `apps/web/src/app/(main)/admin/users/UsersTable.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/admin/websites/AdminWebsitesDataTable.tsx` |  | `apps/web/src/app/(main)/admin/websites/AdminWebsitesDataTable.tsx` | mapping.md | 357 | no |
| shared | `apps/umami/src/app/(main)/admin/websites/AdminWebsitesPage.tsx` |  | `apps/web/src/app/(main)/admin/websites/AdminWebsitesPage.tsx` | mapping.md | 360 | no |
| shared | `apps/umami/src/app/(main)/admin/websites/AdminWebsitesTable.tsx` |  | `apps/web/src/app/(main)/admin/websites/AdminWebsitesTable.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/App.tsx` |  | `apps/web/src/app/(main)/App.tsx` | mapping.md | 375 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardComponentRenderer.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardComponentRenderer.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardComponentSelect.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardComponentSelect.tsx` | mapping.md | 355 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/boardConstants.ts` |  | `apps/web/src/app/(main)/boards/[boardId]/boardConstants.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardControls.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardControls.tsx` | mapping.md | 371 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditBody.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditBody.tsx` | mapping.md | 361 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditColumn.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditColumn.tsx` | mapping.md | 358 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditHeader.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditHeader.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditPage.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditPage.tsx` | mapping.md | 388 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardEditRow.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardEditRow.tsx` | mapping.md | 360 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardShareCreateForm.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardShareCreateForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardShareDialog.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardShareDialog.tsx` | mapping.md | 358 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardSharesTable.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardSharesTable.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewBody.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewBody.tsx` | mapping.md | 357 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewColumn.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewColumn.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewHeader.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewHeader.tsx` | mapping.md | 357 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewPage.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewPage.tsx` | mapping.md | 389 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/BoardViewRow.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/BoardViewRow.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/boards/[boardId]/edit/BoardEditPage.tsx` |  | `apps/web/src/app/(main)/boards/[boardId]/edit/BoardEditPage.tsx` | mapping.md | 366 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardAddButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardAddButton.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardCloneButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardCloneButton.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardCloneForm.tsx` |  | `apps/web/src/app/(main)/boards/BoardCloneForm.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/boards/boardComponentRegistry.tsx` |  | `apps/web/src/app/(main)/boards/boardComponentRegistry.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardDeleteButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardDeleteButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardDesignButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardDesignButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardEditButton.tsx` |  | `apps/web/src/app/(main)/boards/BoardEditButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardEditForm.tsx` |  | `apps/web/src/app/(main)/boards/BoardEditForm.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardEntityBadge.tsx` |  | `apps/web/src/app/(main)/boards/BoardEntityBadge.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardEventPropertyField.tsx` |  | `apps/web/src/app/(main)/boards/BoardEventPropertyField.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardProvider.tsx` |  | `apps/web/src/app/(main)/boards/BoardProvider.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardsDataTable.tsx` |  | `apps/web/src/app/(main)/boards/BoardsDataTable.tsx` | mapping.md | 358 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardsPage.tsx` |  | `apps/web/src/app/(main)/boards/BoardsPage.tsx` | mapping.md | 367 | no |
| shared | `apps/umami/src/app/(main)/boards/BoardsTable.tsx` |  | `apps/web/src/app/(main)/boards/BoardsTable.tsx` | mapping.md | 355 | no |
| shared | `apps/umami/src/app/(main)/boards/eventPropertyConfig.ts` |  | `apps/web/src/app/(main)/boards/eventPropertyConfig.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/app/(main)/boards/TextBlock.tsx` |  | `apps/web/src/app/(main)/boards/TextBlock.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/app/(main)/boards/useBoardEntityAvailability.ts` |  | `apps/web/src/app/(main)/boards/useBoardEntityAvailability.ts` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/boards/useBoardEntityBadgeProps.ts` |  | `apps/web/src/app/(main)/boards/useBoardEntityBadgeProps.ts` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/console/[websiteId]/TestConsolePage.tsx` |  | `apps/web/src/app/(main)/console/[websiteId]/TestConsolePage.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardEditHeader.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardEditHeader.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardEditPage.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardEditPage.tsx` | mapping.md | 389 | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardProvider.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardProvider.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardViewHeader.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardViewHeader.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/dashboard/DashboardViewPage.tsx` |  | `apps/web/src/app/(main)/dashboard/DashboardViewPage.tsx` | mapping.md | 385 | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/edit/LinkEditPage.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/edit/LinkEditPage.tsx` | mapping.md | 362 | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkControls.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkControls.tsx` | mapping.md | 368 | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkHeader.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkHeader.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkMetricsBar.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkMetricsBar.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkPage.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkPage.tsx` | mapping.md | 386 | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkPanels.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkPanels.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkShareForm.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkShareForm.tsx` | mapping.md | 358 | no |
| shared | `apps/umami/src/app/(main)/links/LinkAddButton.tsx` |  | `apps/web/src/app/(main)/links/LinkAddButton.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/links/LinkDeleteButton.tsx` |  | `apps/web/src/app/(main)/links/LinkDeleteButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/links/LinkEditButton.tsx` |  | `apps/web/src/app/(main)/links/LinkEditButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/links/LinkEditForm.tsx` |  | `apps/web/src/app/(main)/links/LinkEditForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/links/LinkProvider.tsx` |  | `apps/web/src/app/(main)/links/LinkProvider.tsx` | mapping.md | 48 | no |
| shared | `apps/umami/src/app/(main)/links/LinksDataTable.tsx` |  | `apps/web/src/app/(main)/links/LinksDataTable.tsx` | mapping.md | 359 | no |
| shared | `apps/umami/src/app/(main)/links/LinksPage.tsx` |  | `apps/web/src/app/(main)/links/LinksPage.tsx` | mapping.md | 366 | no |
| shared | `apps/umami/src/app/(main)/links/LinksTable.tsx` |  | `apps/web/src/app/(main)/links/LinksTable.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/links/LinksUpgradePlaceholder.tsx` |  | `apps/web/src/app/(main)/links/LinksUpgradePlaceholder.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/MobileNav.tsx` |  | `apps/web/src/app/(main)/MobileNav.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/edit/PixelEditPage.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/edit/PixelEditPage.tsx` | mapping.md | 362 | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelControls.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelControls.tsx` | mapping.md | 368 | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelHeader.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelHeader.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelMetricsBar.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelMetricsBar.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelPage.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelPage.tsx` | mapping.md | 386 | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelPanels.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelPanels.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelShareForm.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelShareForm.tsx` | mapping.md | 358 | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelAddButton.tsx` |  | `apps/web/src/app/(main)/pixels/PixelAddButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelDeleteButton.tsx` |  | `apps/web/src/app/(main)/pixels/PixelDeleteButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelEditButton.tsx` |  | `apps/web/src/app/(main)/pixels/PixelEditButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelEditForm.tsx` |  | `apps/web/src/app/(main)/pixels/PixelEditForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelProvider.tsx` |  | `apps/web/src/app/(main)/pixels/PixelProvider.tsx` | mapping.md | 48 | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelsDataTable.tsx` |  | `apps/web/src/app/(main)/pixels/PixelsDataTable.tsx` | mapping.md | 359 | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelsPage.tsx` |  | `apps/web/src/app/(main)/pixels/PixelsPage.tsx` | mapping.md | 365 | no |
| shared | `apps/umami/src/app/(main)/pixels/PixelsTable.tsx` |  | `apps/web/src/app/(main)/pixels/PixelsTable.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeyAddButton.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeyAddButton.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeyAddForm.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeyAddForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeyDeleteButton.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeyDeleteButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeysPage.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeysPage.tsx` | mapping.md | 359 | no |
| shared | `apps/umami/src/app/(main)/settings/api-keys/ApiKeysTable.tsx` |  | `apps/web/src/app/(main)/settings/api-keys/ApiKeysTable.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/DateRangeSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/DateRangeSetting.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/LanguageSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/LanguageSetting.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/PreferenceSettings.tsx` |  | `apps/web/src/app/(main)/settings/preferences/PreferenceSettings.tsx` | mapping.md | 359 | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/PreferencesPage.tsx` |  | `apps/web/src/app/(main)/settings/preferences/PreferencesPage.tsx` | mapping.md | 363 | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/ThemeSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/ThemeSetting.tsx` | mapping.md | 2 | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/TimeFormatSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/TimeFormatSetting.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/TimezoneSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/TimezoneSetting.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/settings/preferences/VersionSetting.tsx` |  | `apps/web/src/app/(main)/settings/preferences/VersionSetting.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/app/(main)/settings/profile/ProfilePage.tsx` |  | `apps/web/src/app/(main)/settings/profile/ProfilePage.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/settings/profile/ProfileSettings.tsx` |  | `apps/web/src/app/(main)/settings/profile/ProfileSettings.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/settings/security/PasswordChangeButton.tsx` |  | `apps/web/src/app/(main)/settings/security/PasswordChangeButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/settings/security/PasswordEditForm.tsx` |  | `apps/web/src/app/(main)/settings/security/PasswordEditForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/settings/security/UserSecurityPage.tsx` |  | `apps/web/src/app/(main)/settings/security/UserSecurityPage.tsx` | mapping.md | 362 | no |
| shared | `apps/umami/src/app/(main)/settings/SettingsLayout.tsx` |  | `apps/web/src/app/(main)/settings/SettingsLayout.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/settings/SettingsNav.tsx` |  | `apps/web/src/app/(main)/settings/SettingsNav.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/settings/teams/[teamId]/TeamSettingsPage.tsx` |  | `apps/web/src/app/(main)/settings/teams/[teamId]/TeamSettingsPage.tsx` | mapping.md | 371 | no |
| shared | `apps/umami/src/app/(main)/settings/teams/TeamsSettingsPage.tsx` |  | `apps/web/src/app/(main)/settings/teams/TeamsSettingsPage.tsx` | mapping.md | 362 | no |
| shared | `apps/umami/src/app/(main)/settings/websites/[websiteId]/WebsiteSettingsPage.tsx` |  | `apps/web/src/app/(main)/settings/websites/[websiteId]/WebsiteSettingsPage.tsx` | mapping.md | 371 | no |
| shared | `apps/umami/src/app/(main)/settings/websites/WebsitesSettingsPage.tsx` |  | `apps/web/src/app/(main)/settings/websites/WebsitesSettingsPage.tsx` | mapping.md | 428 | no |
| shared | `apps/umami/src/app/(main)/SideNav.tsx` |  | `apps/web/src/app/(main)/SideNav.tsx` | mapping.md | 357 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamDeleteForm.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamDeleteForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamEditForm.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamEditForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamManage.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamManage.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMemberEditButton.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMemberEditButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMemberEditForm.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMemberEditForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMemberRemoveButton.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMemberRemoveButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMembersDataTable.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMembersDataTable.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamMembersTable.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamMembersTable.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamSettings.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamSettings.tsx` | mapping.md | 370 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamTwoFactorSettings.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamTwoFactorSettings.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamWebsiteRemoveButton.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamWebsiteRemoveButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamWebsitesDataTable.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamWebsitesDataTable.tsx` | mapping.md | 357 | no |
| shared | `apps/umami/src/app/(main)/teams/[teamId]/TeamWebsitesTable.tsx` |  | `apps/web/src/app/(main)/teams/[teamId]/TeamWebsitesTable.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamAddForm.tsx` |  | `apps/web/src/app/(main)/teams/TeamAddForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamJoinForm.tsx` |  | `apps/web/src/app/(main)/teams/TeamJoinForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamLeaveButton.tsx` |  | `apps/web/src/app/(main)/teams/TeamLeaveButton.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamLeaveForm.tsx` |  | `apps/web/src/app/(main)/teams/TeamLeaveForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamMemberAddForm.tsx` |  | `apps/web/src/app/(main)/teams/TeamMemberAddForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamProvider.tsx` |  | `apps/web/src/app/(main)/teams/TeamProvider.tsx` | mapping.md | 48 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsAddButton.tsx` |  | `apps/web/src/app/(main)/teams/TeamsAddButton.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsDataTable.tsx` |  | `apps/web/src/app/(main)/teams/TeamsDataTable.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsHeader.tsx` |  | `apps/web/src/app/(main)/teams/TeamsHeader.tsx` | mapping.md | 355 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsJoinButton.tsx` |  | `apps/web/src/app/(main)/teams/TeamsJoinButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsMemberAddButton.tsx` |  | `apps/web/src/app/(main)/teams/TeamsMemberAddButton.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsPage.tsx` |  | `apps/web/src/app/(main)/teams/TeamsPage.tsx` | mapping.md | 363 | no |
| shared | `apps/umami/src/app/(main)/teams/TeamsTable.tsx` |  | `apps/web/src/app/(main)/teams/TeamsTable.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/TopNav.tsx` |  | `apps/web/src/app/(main)/TopNav.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/UpdateNotice.tsx` |  | `apps/web/src/app/(main)/UpdateNotice.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/Attribution.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/attribution/Attribution.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/AttributionPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/attribution/AttributionPage.tsx` | mapping.md | 373 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/Breakdown.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/breakdown/Breakdown.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/BreakdownPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/breakdown/BreakdownPage.tsx` | mapping.md | 373 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/FieldSelectForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/breakdown/FieldSelectForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/BoardFunnel.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/BoardFunnel.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/EventDataFilterRow.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/EventDataFilterRow.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/format.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/format.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/Funnel.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/Funnel.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelAddButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelAddButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelBreakdown.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelBreakdown.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelEditForm.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelExpandedView.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelExpandedView.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelsPage.tsx` | mapping.md | 372 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelStepLabel.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelStepLabel.tsx` | mapping.md | 40 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/BoardGoal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/BoardGoal.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/Goal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/Goal.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalAddButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalAddButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalBreakdown.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalBreakdown.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalEditForm.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalExpandedView.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalExpandedView.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalsPage.tsx` | mapping.md | 372 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/Heatmap.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/Heatmap.tsx` | mapping.md | 417 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/HeatmapsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/HeatmapsPage.tsx` | mapping.md | 439 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/Journey.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/journeys/Journey.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/JourneysPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/journeys/JourneysPage.tsx` | mapping.md | 374 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/Performance.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/performance/Performance.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/PerformancePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/performance/PerformancePage.tsx` | mapping.md | 375 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/Retention.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/retention/Retention.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/RetentionPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/retention/RetentionPage.tsx` | mapping.md | 371 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsBar.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsTable.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/Revenue.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/Revenue.tsx` | mapping.md | 378 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsBar.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsTable.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenuePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenuePage.tsx` | mapping.md | 399 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueSessionsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueSessionsDataTable.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/useBoardRevenueCurrency.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/useBoardRevenueCurrency.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/BoardUTM.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/utm/BoardUTM.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/UTM.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/utm/UTM.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/UTMPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/utm/UTMPage.tsx` | mapping.md | 371 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/annotations/AnnotationDeleteButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/annotations/AnnotationEditForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationsButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/annotations/AnnotationsButton.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationsModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/annotations/AnnotationsModal.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortAddButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortAddButton.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortDeleteButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortEditButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortEditButton.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortEditForm.tsx` | mapping.md | 355 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortsDataTable.tsx` | mapping.md | 364 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortsPage.tsx` | mapping.md | 380 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/CohortsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/CohortsTable.tsx` | mapping.md | 360 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/compare/ComparePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/compare/ComparePage.tsx` | mapping.md | 371 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/compare/CompareTables.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/compare/CompareTables.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/errors/[issueId]/ErrorIssuePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/errors/[issueId]/ErrorIssuePage.tsx` | mapping.md | 396 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/errors/ErrorShared.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/errors/ErrorShared.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/errors/ErrorsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/errors/ErrorsPage.tsx` | mapping.md | 376 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/event-data/EventDataPivotTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/event-data/EventDataPivotTable.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/BoardEventProperties.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/BoardEventProperties.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventProperties.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventProperties.tsx` | mapping.md | 364 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventsDataTable.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventsMetricsBar.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventsPage.tsx` | mapping.md | 404 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventsTable.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/ExpandedViewModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/ExpandedViewModal.tsx` | mapping.md | 359 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/AdsConnectionSelect.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/AdsConnectionSelect.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/format.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/format.ts` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsChart.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsConversionsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsConversionsTable.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsPage.tsx` | mapping.md | 377 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsTable.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeActiveUsers.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeActiveUsers.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeMetricsBar.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeCountries.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimeCountries.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeHeader.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimeHeader.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeLog.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimeLog.tsx` | mapping.md | 373 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimePage.tsx` | mapping.md | 380 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimePaths.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimePaths.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeReferrers.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimeReferrers.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayback.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayback.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayer.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayer.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplaySaveForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplaySaveForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplayFilterButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplayFilterButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplayModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplayModal.tsx` | mapping.md | 358 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplaysDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplaysDataTable.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplaysPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplaysPage.tsx` | mapping.md | 401 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplaysTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/ReplaysTable.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/SavedReplaysDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/SavedReplaysDataTable.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/replays/SavedReplaysTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/replays/SavedReplaysTable.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleChart.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsolePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/search-console/SearchConsolePage.tsx` | mapping.md | 374 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleTable.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentAddButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentAddButton.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentDeleteButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentEditButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentEditButton.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentEditForm.tsx` | mapping.md | 355 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentsDataTable.tsx` | mapping.md | 364 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentsPage.tsx` | mapping.md | 379 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/segments/SegmentsTable.tsx` | mapping.md | 360 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/session-data/SessionDataPivotTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/session-data/SessionDataPivotTable.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/session-data/SessionPropertyChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/session-data/SessionPropertyChart.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionActivity.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionActivity.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionData.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionData.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionDeleteButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionInfo.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionInfo.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionModal.tsx` | mapping.md | 372 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfile.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionProfile.tsx` | mapping.md | 370 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfileModal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionProfileModal.tsx` | mapping.md | 372 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProperties.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionProperties.tsx` | mapping.md | 366 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysDataTable.tsx` | mapping.md | 360 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysTable.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsDataTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionsDataTable.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionsPage.tsx` | mapping.md | 406 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionsTable.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionStats.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/sessions/SessionStats.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/constants.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/constants.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/SettingsPage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/SettingsPage.tsx` | mapping.md | 372 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/ShareDeleteButton.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/ShareDeleteButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/ShareEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/ShareEditForm.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/SharesTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/SharesTable.tsx` | mapping.md | 355 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteData.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteData.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteDeleteForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteDeleteForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteEditForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteReplaySettings.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteReplaySettings.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteResetForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteResetForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteSettings.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteSettings.tsx` | mapping.md | 368 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteSettingsHeader.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteSettingsHeader.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteShareForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteShareForm.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteTrackingCode.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteTrackingCode.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteTransferForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/settings/WebsiteTransferForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteControls.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteControls.tsx` | mapping.md | 368 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteExpandedMenu.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteExpandedMenu.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteExpandedView.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteExpandedView.tsx` | mapping.md | 357 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteHeader.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteHeader.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteLayout.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteLayout.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteMetricsBar.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteNav.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteNav.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsitePage.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsitePage.tsx` | mapping.md | 389 | no |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsitePanels.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsitePanels.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/WebsiteAddButton.tsx` |  | `apps/web/src/app/(main)/websites/WebsiteAddButton.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/(main)/websites/WebsiteAddForm.tsx` |  | `apps/web/src/app/(main)/websites/WebsiteAddForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/WebsiteProvider.tsx` |  | `apps/web/src/app/(main)/websites/WebsiteProvider.tsx` | mapping.md | 48 | no |
| shared | `apps/umami/src/app/(main)/websites/WebsitesDataTable.tsx` |  | `apps/web/src/app/(main)/websites/WebsitesDataTable.tsx` | mapping.md | 427 | no |
| shared | `apps/umami/src/app/(main)/websites/WebsitesHeader.tsx` |  | `apps/web/src/app/(main)/websites/WebsitesHeader.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/app/(main)/websites/WebsitesPage.tsx` |  | `apps/web/src/app/(main)/websites/WebsitesPage.tsx` | mapping.md | 428 | no |
| shared | `apps/umami/src/app/(main)/websites/WebsiteSparkline.tsx` |  | `apps/web/src/app/(main)/websites/WebsiteSparkline.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/(main)/websites/WebsitesTable.tsx` |  | `apps/web/src/app/(main)/websites/WebsitesTable.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/app/api/auth/login/schema.ts` |  | `apps/web/src/api/auth/login/schema.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/app/api/send/request-schema.ts` |  | `apps/web/src/api/send/request-schema.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/app/api/websites/[websiteId]/analytics-schema.ts` |  | `apps/web/src/api/websites/[websiteId]/analytics-schema.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/app/api/websites/request-schema.ts` |  | `apps/web/src/api/websites/request-schema.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/app/login/LoginForm.tsx` |  | `apps/web/src/app/login/LoginForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/login/LoginPage.tsx` |  | `apps/web/src/app/login/LoginPage.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/login/two-factor/LoginTwoFactorPage.tsx` |  | `apps/web/src/app/login/two-factor/LoginTwoFactorPage.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/app/logout/LogoutPage.tsx` |  | `apps/web/src/app/logout/LogoutPage.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/Providers.tsx` |  | `apps/web/src/app/Providers.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/share/[slug]/[[...path]]/ShareBranding.tsx` |  | `apps/web/src/app/share/[slug]/[[...path]]/ShareBranding.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/app/share/[slug]/[[...path]]/ShareFooter.tsx` |  | `apps/web/src/app/share/[slug]/[[...path]]/ShareFooter.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/app/share/[slug]/[[...path]]/ShareNav.tsx` |  | `apps/web/src/app/share/[slug]/[[...path]]/ShareNav.tsx` | mapping.md | 360 | no |
| shared | `apps/umami/src/app/share/[slug]/[[...path]]/SharePage.tsx` |  | `apps/web/src/app/share/[slug]/[[...path]]/SharePage.tsx` | mapping.md | 499 | no |
| shared | `apps/umami/src/app/share/ShareProvider.tsx` |  | `apps/web/src/app/share/ShareProvider.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/app/sso/SSOPage.tsx` |  | `apps/web/src/app/sso/SSOPage.tsx` | mapping.md | 3 | no |
| shared | `apps/umami/src/components/charts/BarChart.tsx` |  | `apps/web/src/components/charts/BarChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/charts/BubbleChart.tsx` |  | `apps/web/src/components/charts/BubbleChart.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/charts/Chart.tsx` |  | `apps/web/src/components/charts/Chart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/charts/ChartAnnotationMarkers.tsx` |  | `apps/web/src/components/charts/ChartAnnotationMarkers.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/charts/ChartTooltip.tsx` |  | `apps/web/src/components/charts/ChartTooltip.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/charts/DistributionBarChart.tsx` |  | `apps/web/src/components/charts/DistributionBarChart.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/charts/PieChart.tsx` |  | `apps/web/src/components/charts/PieChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/common/ActionForm.tsx` |  | `apps/web/src/components/common/ActionForm.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/AnimatedDiv.tsx` |  | `apps/web/src/components/common/AnimatedDiv.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/Avatar.tsx` |  | `apps/web/src/components/common/Avatar.tsx` | mapping.md | 2 | no |
| shared | `apps/umami/src/components/common/Badge.tsx` |  | `apps/web/src/components/common/Badge.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/common/ComboBox.tsx` |  | `apps/web/src/components/common/ComboBox.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/ConfirmationForm.tsx` |  | `apps/web/src/components/common/ConfirmationForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/ControlledDialog.tsx` |  | `apps/web/src/components/common/ControlledDialog.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/CopyButton.tsx` |  | `apps/web/src/components/common/CopyButton.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/common/DataGrid.tsx` |  | `apps/web/src/components/common/DataGrid.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/common/DateDisplay.tsx` |  | `apps/web/src/components/common/DateDisplay.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/DateDistance.tsx` |  | `apps/web/src/components/common/DateDistance.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/Empty.tsx` |  | `apps/web/src/components/common/Empty.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/common/EmptyPlaceholder.tsx` |  | `apps/web/src/components/common/EmptyPlaceholder.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/ErrorBoundary.tsx` |  | `apps/web/src/components/common/ErrorBoundary.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/ErrorMessage.tsx` |  | `apps/web/src/components/common/ErrorMessage.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/common/ExternalLink.tsx` |  | `apps/web/src/components/common/ExternalLink.tsx` | mapping.md | 2 | no |
| shared | `apps/umami/src/components/common/Favicon.tsx` |  | `apps/web/src/components/common/Favicon.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/common/FilterLink.tsx` |  | `apps/web/src/components/common/FilterLink.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/common/FilterRecord.tsx` |  | `apps/web/src/components/common/FilterRecord.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/common/GridRow.tsx` |  | `apps/web/src/components/common/GridRow.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/IconLabel.tsx` |  | `apps/web/src/components/common/IconLabel.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/Link.tsx` |  | `apps/web/src/components/common/Link.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/LinkButton.tsx` |  | `apps/web/src/components/common/LinkButton.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/common/LoadingPanel.tsx` |  | `apps/web/src/components/common/LoadingPanel.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/common/MultiSelect.tsx` |  | `apps/web/src/components/common/MultiSelect.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/common/NavMenu.tsx` |  | `apps/web/src/components/common/NavMenu.tsx` | mapping.md | 2 | no |
| shared | `apps/umami/src/components/common/OtpInput.tsx` |  | `apps/web/src/components/common/OtpInput.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/OverlayScrollArea.tsx` |  | `apps/web/src/components/common/OverlayScrollArea.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/common/PageBody.tsx` |  | `apps/web/src/components/common/PageBody.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/PageHeader.tsx` |  | `apps/web/src/components/common/PageHeader.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/Pager.tsx` |  | `apps/web/src/components/common/Pager.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/Panel.tsx` |  | `apps/web/src/components/common/Panel.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/SectionHeader.tsx` |  | `apps/web/src/components/common/SectionHeader.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/common/SortableLabel.tsx` |  | `apps/web/src/components/common/SortableLabel.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/TypeConfirmationForm.tsx` |  | `apps/web/src/components/common/TypeConfirmationForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/common/TypeIcon.tsx` |  | `apps/web/src/components/common/TypeIcon.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/hooks/context/useBoard.ts` |  | `apps/web/src/components/hooks/context/useBoard.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/context/useLink.ts` |  | `apps/web/src/components/hooks/context/useLink.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/context/usePixel.ts` |  | `apps/web/src/components/hooks/context/usePixel.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/context/useShare.ts` |  | `apps/web/src/components/hooks/context/useShare.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/context/useTeam.ts` |  | `apps/web/src/components/hooks/context/useTeam.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/context/useUser.ts` |  | `apps/web/src/components/hooks/context/useUser.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/context/useWebsite.ts` |  | `apps/web/src/components/hooks/context/useWebsite.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/index.ts` |  | `apps/web/src/components/hooks/index.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useActiveUsersQuery.ts` |  | `apps/web/src/components/hooks/queries/useActiveUsersQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useAdsConnectionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useAdsConnectionsQuery.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/components/hooks/queries/useAnalyticsQuery.ts` |  | `apps/web/src/components/hooks/queries/useAnalyticsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useApiKeysQuery.ts` |  | `apps/web/src/components/hooks/queries/useApiKeysQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useAttributionQuery.ts` |  | `apps/web/src/components/hooks/queries/useAttributionQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useBoardQuery.ts` |  | `apps/web/src/components/hooks/queries/useBoardQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useBoardSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/useBoardSharesQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useBoardsQuery.ts` |  | `apps/web/src/components/hooks/queries/useBoardsQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useBreakdownQuery.ts` |  | `apps/web/src/components/hooks/queries/useBreakdownQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useDashboardQuery.ts` |  | `apps/web/src/components/hooks/queries/useDashboardQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useDateRangeQuery.ts` |  | `apps/web/src/components/hooks/queries/useDateRangeQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useDeleteQuery.ts` |  | `apps/web/src/components/hooks/queries/useDeleteQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useEventDataPivotQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventDataPivotQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useEventDataPropertiesQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventDataPropertiesQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useEventDataQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventDataQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useEventStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventStatsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useFunnelQuery.ts` |  | `apps/web/src/components/hooks/queries/useFunnelQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useGoalQuery.ts` |  | `apps/web/src/components/hooks/queries/useGoalQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useGoogleAdsQuery.ts` |  | `apps/web/src/components/hooks/queries/useGoogleAdsQuery.ts` | mapping.md | 3 | no |
| shared | `apps/umami/src/components/hooks/queries/useHeatmapQuery.ts` |  | `apps/web/src/components/hooks/queries/useHeatmapQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useJourneyQuery.ts` |  | `apps/web/src/components/hooks/queries/useJourneyQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useLinkQuery.ts` |  | `apps/web/src/components/hooks/queries/useLinkQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useLinkSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/useLinkSharesQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useLinksQuery.ts` |  | `apps/web/src/components/hooks/queries/useLinksQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useLoginQuery.ts` |  | `apps/web/src/components/hooks/queries/useLoginQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/usePerformanceChartQuery.ts` |  | `apps/web/src/components/hooks/queries/usePerformanceChartQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/usePerformanceMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePerformanceMetricsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/usePerformanceStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePerformanceStatsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/usePixelQuery.ts` |  | `apps/web/src/components/hooks/queries/usePixelQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/usePixelSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePixelSharesQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/usePixelsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePixelsQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyArraySeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyArraySeriesQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyDateSeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyDateSeriesQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyFieldsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyFieldsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyNumericSeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyNumericSeriesQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyNumericStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyNumericStatsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertySeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertySeriesQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/usePropertyValuesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyValuesQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useRealtimeQuery.ts` |  | `apps/web/src/components/hooks/queries/useRealtimeQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useReplayQuery.ts` |  | `apps/web/src/components/hooks/queries/useReplayQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useReplaySavedQuery.ts` |  | `apps/web/src/components/hooks/queries/useReplaySavedQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useReplaysQuery.ts` |  | `apps/web/src/components/hooks/queries/useReplaysQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useRetentionQuery.ts` |  | `apps/web/src/components/hooks/queries/useRetentionQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useRevenueChartQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueChartQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useRevenueMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueMetricsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useRevenueSessionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueSessionsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useRevenueStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueStatsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useSavedDefinitionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useSavedDefinitionsQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useSavedReplaysQuery.ts` |  | `apps/web/src/components/hooks/queries/useSavedReplaysQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useSearchConsoleQuery.ts` |  | `apps/web/src/components/hooks/queries/useSearchConsoleQuery.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionActivityQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionActivityQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataActivityStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataActivityStatsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataPivotQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataPivotQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataPropertiesQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataPropertiesQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataValuesQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataValuesQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useSessionReplaysQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionReplaysQuery.ts` | mapping.md | 54 | no |
| shared | `apps/umami/src/components/hooks/queries/useShareTokenQuery.ts` |  | `apps/web/src/components/hooks/queries/useShareTokenQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useTeamMembersQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamMembersQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useTeamQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useTeamsQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamsQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useTeamWebsitesQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamWebsitesQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useTwoFactorStatusQuery.ts` |  | `apps/web/src/components/hooks/queries/useTwoFactorStatusQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useTwoFactorUserStatus.ts` |  | `apps/web/src/components/hooks/queries/useTwoFactorUserStatus.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useTwoFactorVerifyMutation.ts` |  | `apps/web/src/components/hooks/queries/useTwoFactorVerifyMutation.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useUpdateQuery.ts` |  | `apps/web/src/components/hooks/queries/useUpdateQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useUserQuery.ts` |  | `apps/web/src/components/hooks/queries/useUserQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useUsersQuery.ts` |  | `apps/web/src/components/hooks/queries/useUsersQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useUserTeamsQuery.ts` |  | `apps/web/src/components/hooks/queries/useUserTeamsQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useUserWebsitesQuery.ts` |  | `apps/web/src/components/hooks/queries/useUserWebsitesQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useUTMMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useUTMMetricsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteAnnotationsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteAnnotationsQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteCohortQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteCohortQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteCohortsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteCohortsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteEventsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteEventsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteEventsSeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteEventsSeriesQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteExpandedMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteExpandedMetricsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteListChartsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteListChartsQuery.ts` | mapping.md | 55 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteMetricsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsitePageviewsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsitePageviewsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSegmentQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSegmentQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSegmentsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSegmentsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSessionQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSessionQuery.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSessionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSessionsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSessionStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSessionStatsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSharesQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsitesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsitesQuery.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteStatsQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteValuesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteValuesQuery.ts` | mapping.md | 53 | no |
| shared | `apps/umami/src/components/hooks/queries/useWeeklyTrafficQuery.ts` |  | `apps/web/src/components/hooks/queries/useWeeklyTrafficQuery.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/useApi.ts` |  | `apps/web/src/components/hooks/useApi.ts` | mapping.md | 45 | no |
| shared | `apps/umami/src/components/hooks/useBarDrillDown.ts` |  | `apps/web/src/components/hooks/useBarDrillDown.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/components/hooks/useConfig.ts` |  | `apps/web/src/components/hooks/useConfig.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/components/hooks/useCountryNames.ts` |  | `apps/web/src/components/hooks/useCountryNames.ts` | mapping.md | 3 | no |
| shared | `apps/umami/src/components/hooks/useDateParameters.ts` |  | `apps/web/src/components/hooks/useDateParameters.ts` | mapping.md | 49 | no |
| shared | `apps/umami/src/components/hooks/useDateRange.ts` |  | `apps/web/src/components/hooks/useDateRange.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/useDocumentClick.ts` |  | `apps/web/src/components/hooks/useDocumentClick.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/hooks/useEscapeKey.ts` |  | `apps/web/src/components/hooks/useEscapeKey.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/hooks/useFields.ts` |  | `apps/web/src/components/hooks/useFields.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/components/hooks/useFilterParameters.ts` |  | `apps/web/src/components/hooks/useFilterParameters.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/useFilters.ts` |  | `apps/web/src/components/hooks/useFilters.ts` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/hooks/useFlag.ts` |  | `apps/web/src/components/hooks/useFlag.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/hooks/useForceUpdate.ts` |  | `apps/web/src/components/hooks/useForceUpdate.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/hooks/useFormat.ts` |  | `apps/web/src/components/hooks/useFormat.ts` | mapping.md | 53 | no |
| shared | `apps/umami/src/components/hooks/useGlobalState.ts` |  | `apps/web/src/components/hooks/useGlobalState.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/hooks/useLanguageNames.ts` |  | `apps/web/src/components/hooks/useLanguageNames.ts` | mapping.md | 3 | no |
| shared | `apps/umami/src/components/hooks/useLocale.ts` |  | `apps/web/src/components/hooks/useLocale.ts` | mapping.md | 45 | no |
| shared | `apps/umami/src/components/hooks/useMessages.ts` |  | `apps/web/src/components/hooks/useMessages.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/components/hooks/useMobile.ts` |  | `apps/web/src/components/hooks/useMobile.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/hooks/useModified.ts` |  | `apps/web/src/components/hooks/useModified.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/hooks/useNavigation.ts` |  | `apps/web/src/components/hooks/useNavigation.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/hooks/useOperatorLabels.ts` |  | `apps/web/src/components/hooks/useOperatorLabels.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/components/hooks/usePagedQuery.ts` |  | `apps/web/src/components/hooks/usePagedQuery.ts` | mapping.md | 47 | no |
| shared | `apps/umami/src/components/hooks/usePageParameters.ts` |  | `apps/web/src/components/hooks/usePageParameters.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/components/hooks/useReducedMotion.ts` |  | `apps/web/src/components/hooks/useReducedMotion.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/hooks/useRegionNames.ts` |  | `apps/web/src/components/hooks/useRegionNames.ts` | mapping.md | 5 | no |
| shared | `apps/umami/src/components/hooks/useSlug.ts` |  | `apps/web/src/components/hooks/useSlug.ts` | mapping.md | 4 | no |
| shared | `apps/umami/src/components/hooks/useSticky.ts` |  | `apps/web/src/components/hooks/useSticky.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/hooks/useSubscription.ts` |  | `apps/web/src/components/hooks/useSubscription.ts` | mapping.md | 50 | no |
| shared | `apps/umami/src/components/hooks/useTimezone.ts` |  | `apps/web/src/components/hooks/useTimezone.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/components/hooks/useWebsiteNavItems.tsx` |  | `apps/web/src/components/hooks/useWebsiteNavItems.tsx` | mapping.md | 86 | no |
| shared | `apps/umami/src/components/icons.ts` |  | `apps/web/src/components/icons.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/input/ActionSelect.tsx` |  | `apps/web/src/components/input/ActionSelect.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/input/BoardSelect.tsx` |  | `apps/web/src/components/input/BoardSelect.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/CurrencySelect.tsx` |  | `apps/web/src/components/input/CurrencySelect.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/DateFilter.tsx` |  | `apps/web/src/components/input/DateFilter.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/components/input/DialogButton.tsx` |  | `apps/web/src/components/input/DialogButton.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/input/DownloadButton.tsx` |  | `apps/web/src/components/input/DownloadButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/ExportButton.tsx` |  | `apps/web/src/components/input/ExportButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/FieldFilters.tsx` |  | `apps/web/src/components/input/FieldFilters.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/components/input/FilterBar.tsx` |  | `apps/web/src/components/input/FilterBar.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/components/input/FilterButtons.tsx` |  | `apps/web/src/components/input/FilterButtons.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/input/FilterEditForm.tsx` |  | `apps/web/src/components/input/FilterEditForm.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/components/input/LanguageButton.tsx` |  | `apps/web/src/components/input/LanguageButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/input/LanguageMenu.tsx` |  | `apps/web/src/components/input/LanguageMenu.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/LinkSelect.tsx` |  | `apps/web/src/components/input/LinkSelect.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/LookupField.tsx` |  | `apps/web/src/components/input/LookupField.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/input/MenuButton.tsx` |  | `apps/web/src/components/input/MenuButton.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/input/MobileMenuButton.tsx` |  | `apps/web/src/components/input/MobileMenuButton.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/input/MonthFilter.tsx` |  | `apps/web/src/components/input/MonthFilter.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/input/MonthSelect.tsx` |  | `apps/web/src/components/input/MonthSelect.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/PixelSelect.tsx` |  | `apps/web/src/components/input/PixelSelect.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/PreferencesButton.tsx` |  | `apps/web/src/components/input/PreferencesButton.tsx` | mapping.md | 355 | no |
| shared | `apps/umami/src/components/input/ProfileButton.tsx` |  | `apps/web/src/components/input/ProfileButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/SavedDefinitionEditButton.tsx` |  | `apps/web/src/components/input/SavedDefinitionEditButton.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/input/SegmentFilters.tsx` |  | `apps/web/src/components/input/SegmentFilters.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/TeamsButton.tsx` |  | `apps/web/src/components/input/TeamsButton.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/ThemeModeSelector.tsx` |  | `apps/web/src/components/input/ThemeModeSelector.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/input/UnitFilter.tsx` |  | `apps/web/src/components/input/UnitFilter.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/UserButton.tsx` |  | `apps/web/src/components/input/UserButton.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/input/UserSelect.tsx` |  | `apps/web/src/components/input/UserSelect.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/WebsiteDateFilter.tsx` |  | `apps/web/src/components/input/WebsiteDateFilter.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/components/input/WebsiteFilterButton.tsx` |  | `apps/web/src/components/input/WebsiteFilterButton.tsx` | mapping.md | 358 | no |
| shared | `apps/umami/src/components/input/WebsiteSelect.tsx` |  | `apps/web/src/components/input/WebsiteSelect.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/input/WebsiteValueComboBox.tsx` |  | `apps/web/src/components/input/WebsiteValueComboBox.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/messages.ts` |  | `apps/web/src/components/messages.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/metrics/ActiveUsers.tsx` |  | `apps/web/src/components/metrics/ActiveUsers.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/metrics/ChangeLabel.tsx` |  | `apps/web/src/components/metrics/ChangeLabel.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/metrics/DatePickerForm.tsx` |  | `apps/web/src/components/metrics/DatePickerForm.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/metrics/EventData.tsx` |  | `apps/web/src/components/metrics/EventData.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/metrics/EventsChart.tsx` |  | `apps/web/src/components/metrics/EventsChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/metrics/Legend.tsx` |  | `apps/web/src/components/metrics/Legend.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/metrics/ListTable.tsx` |  | `apps/web/src/components/metrics/ListTable.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/metrics/MetricCard.tsx` |  | `apps/web/src/components/metrics/MetricCard.tsx` | mapping.md | 9 | no |
| shared | `apps/umami/src/components/metrics/MetricLabel.tsx` |  | `apps/web/src/components/metrics/MetricLabel.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/metrics/MetricsBar.tsx` |  | `apps/web/src/components/metrics/MetricsBar.tsx` | mapping.md | 1 | no |
| shared | `apps/umami/src/components/metrics/MetricsExpandedTable.tsx` |  | `apps/web/src/components/metrics/MetricsExpandedTable.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/components/metrics/MetricsTable.tsx` |  | `apps/web/src/components/metrics/MetricsTable.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/metrics/PageviewsChart.tsx` |  | `apps/web/src/components/metrics/PageviewsChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/metrics/RealtimeChart.tsx` |  | `apps/web/src/components/metrics/RealtimeChart.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/metrics/WeeklyTraffic.tsx` |  | `apps/web/src/components/metrics/WeeklyTraffic.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/metrics/WorldMap.tsx` |  | `apps/web/src/components/metrics/WorldMap.tsx` | mapping.md | 348 | no |
| shared | `apps/umami/src/components/modals/PasswordChangeRequiredModal.tsx` |  | `apps/web/src/components/modals/PasswordChangeRequiredModal.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/modals/TwoFactorDisableModal.tsx` |  | `apps/web/src/components/modals/TwoFactorDisableModal.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/modals/TwoFactorSetupModal.tsx` |  | `apps/web/src/components/modals/TwoFactorSetupModal.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/components/modals/TwoFactorSuccessModal.tsx` |  | `apps/web/src/components/modals/TwoFactorSuccessModal.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/property-data/getPropertyTableData.ts` |  | `apps/web/src/components/property-data/getPropertyTableData.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/property-data/PropertyChart.tsx` |  | `apps/web/src/components/property-data/PropertyChart.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/property-data/PropertyDateChart.tsx` |  | `apps/web/src/components/property-data/PropertyDateChart.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/property-data/PropertyFilterBar.tsx` |  | `apps/web/src/components/property-data/PropertyFilterBar.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/property-data/PropertyFilterButton.tsx` |  | `apps/web/src/components/property-data/PropertyFilterButton.tsx` | mapping.md | 354 | no |
| shared | `apps/umami/src/components/property-data/PropertyFilterEditForm.tsx` |  | `apps/web/src/components/property-data/PropertyFilterEditForm.tsx` | mapping.md | 353 | no |
| shared | `apps/umami/src/components/property-data/PropertyFilterRecord.tsx` |  | `apps/web/src/components/property-data/PropertyFilterRecord.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/components/property-data/PropertyFilters.tsx` |  | `apps/web/src/components/property-data/PropertyFilters.tsx` | mapping.md | 352 | no |
| shared | `apps/umami/src/components/property-data/PropertyNumericChart.tsx` |  | `apps/web/src/components/property-data/PropertyNumericChart.tsx` | mapping.md | 349 | no |
| shared | `apps/umami/src/components/share/SharedSharesTable.tsx` |  | `apps/web/src/components/share/SharedSharesTable.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/share/SimpleShareCreateForm.tsx` |  | `apps/web/src/components/share/SimpleShareCreateForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/share/SimpleShareEditButton.tsx` |  | `apps/web/src/components/share/SimpleShareEditButton.tsx` | mapping.md | 351 | no |
| shared | `apps/umami/src/components/share/SimpleShareEditForm.tsx` |  | `apps/web/src/components/share/SimpleShareEditForm.tsx` | mapping.md | 350 | no |
| shared | `apps/umami/src/components/share/SimpleSharesTable.tsx` |  | `apps/web/src/components/share/SimpleSharesTable.tsx` | mapping.md | 356 | no |
| shared | `apps/umami/src/components/svg/AddUser.tsx` |  | `apps/web/src/components/svg/AddUser.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/BarChart.tsx` |  | `apps/web/src/components/svg/BarChart.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Bars.tsx` |  | `apps/web/src/components/svg/Bars.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Bolt.tsx` |  | `apps/web/src/components/svg/Bolt.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Bookmark.tsx` |  | `apps/web/src/components/svg/Bookmark.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Change.tsx` |  | `apps/web/src/components/svg/Change.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Compare.tsx` |  | `apps/web/src/components/svg/Compare.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Dashboard.tsx` |  | `apps/web/src/components/svg/Dashboard.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Download.tsx` |  | `apps/web/src/components/svg/Download.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Expand.tsx` |  | `apps/web/src/components/svg/Expand.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Export.tsx` |  | `apps/web/src/components/svg/Export.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Flag.tsx` |  | `apps/web/src/components/svg/Flag.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Funnel.tsx` |  | `apps/web/src/components/svg/Funnel.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Gauge.tsx` |  | `apps/web/src/components/svg/Gauge.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Gear.tsx` |  | `apps/web/src/components/svg/Gear.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/index.ts` |  | `apps/web/src/components/svg/index.ts` | mapping.md | 38 | no |
| shared | `apps/umami/src/components/svg/Lightbulb.tsx` |  | `apps/web/src/components/svg/Lightbulb.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Lightning.tsx` |  | `apps/web/src/components/svg/Lightning.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Location.tsx` |  | `apps/web/src/components/svg/Location.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Lock.tsx` |  | `apps/web/src/components/svg/Lock.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Logo.tsx` |  | `apps/web/src/components/svg/Logo.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/LogoWhite.tsx` |  | `apps/web/src/components/svg/LogoWhite.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Magnet.tsx` |  | `apps/web/src/components/svg/Magnet.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Money.tsx` |  | `apps/web/src/components/svg/Money.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Network.tsx` |  | `apps/web/src/components/svg/Network.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Nodes.tsx` |  | `apps/web/src/components/svg/Nodes.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Overview.tsx` |  | `apps/web/src/components/svg/Overview.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Path.tsx` |  | `apps/web/src/components/svg/Path.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Profile.tsx` |  | `apps/web/src/components/svg/Profile.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Pushpin.tsx` |  | `apps/web/src/components/svg/Pushpin.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Redo.tsx` |  | `apps/web/src/components/svg/Redo.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Reports.tsx` |  | `apps/web/src/components/svg/Reports.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Security.tsx` |  | `apps/web/src/components/svg/Security.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Speaker.tsx` |  | `apps/web/src/components/svg/Speaker.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Switch.tsx` |  | `apps/web/src/components/svg/Switch.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Tag.tsx` |  | `apps/web/src/components/svg/Tag.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Target.tsx` |  | `apps/web/src/components/svg/Target.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Visitor.tsx` |  | `apps/web/src/components/svg/Visitor.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/components/svg/Website.tsx` |  | `apps/web/src/components/svg/Website.tsx` | mapping.md | 0 | no |
| shared | `apps/umami/src/generated/prisma/client.ts` |  | `apps/web/src/generated/prisma/client.ts` | mapping.md | 34 | no |
| shared | `apps/umami/src/generated/prisma/commonInputTypes.ts` |  | `apps/web/src/generated/prisma/commonInputTypes.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/enums.ts` |  | `apps/web/src/generated/prisma/enums.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/generated/prisma/internal/class.ts` |  | `apps/web/src/generated/prisma/internal/class.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/internal/prismaNamespace.ts` |  | `apps/web/src/generated/prisma/internal/prismaNamespace.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models.ts` |  | `apps/web/src/generated/prisma/models.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Annotation.ts` |  | `apps/web/src/generated/prisma/models/Annotation.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/ApiKey.ts` |  | `apps/web/src/generated/prisma/models/ApiKey.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/AppSetting.ts` |  | `apps/web/src/generated/prisma/models/AppSetting.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Board.ts` |  | `apps/web/src/generated/prisma/models/Board.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/ErrorEvent.ts` |  | `apps/web/src/generated/prisma/models/ErrorEvent.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/ErrorIssue.ts` |  | `apps/web/src/generated/prisma/models/ErrorIssue.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/ErrorRateLimit.ts` |  | `apps/web/src/generated/prisma/models/ErrorRateLimit.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/EventData.ts` |  | `apps/web/src/generated/prisma/models/EventData.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/HeatmapEvent.ts` |  | `apps/web/src/generated/prisma/models/HeatmapEvent.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Link.ts` |  | `apps/web/src/generated/prisma/models/Link.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Pixel.ts` |  | `apps/web/src/generated/prisma/models/Pixel.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Report.ts` |  | `apps/web/src/generated/prisma/models/Report.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Revenue.ts` |  | `apps/web/src/generated/prisma/models/Revenue.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Segment.ts` |  | `apps/web/src/generated/prisma/models/Segment.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Session.ts` |  | `apps/web/src/generated/prisma/models/Session.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/SessionData.ts` |  | `apps/web/src/generated/prisma/models/SessionData.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/SessionLink.ts` |  | `apps/web/src/generated/prisma/models/SessionLink.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/SessionReplay.ts` |  | `apps/web/src/generated/prisma/models/SessionReplay.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/SessionReplaySaved.ts` |  | `apps/web/src/generated/prisma/models/SessionReplaySaved.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Share.ts` |  | `apps/web/src/generated/prisma/models/Share.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Team.ts` |  | `apps/web/src/generated/prisma/models/Team.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/TeamUser.ts` |  | `apps/web/src/generated/prisma/models/TeamUser.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorAuth.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorAuth.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorBackupCode.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorBackupCode.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorOtpUsed.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorOtpUsed.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorRateLimit.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorRateLimit.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/User.ts` |  | `apps/web/src/generated/prisma/models/User.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/Website.ts` |  | `apps/web/src/generated/prisma/models/Website.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/generated/prisma/models/WebsiteEvent.ts` |  | `apps/web/src/generated/prisma/models/WebsiteEvent.ts` | mapping.md | 33 | no |
| shared | `apps/umami/src/index.ts` |  | `apps/web/src/index.ts` | mapping.md | 427 | no |
| shared | `apps/umami/src/lib/analytics-query.ts` |  | `apps/web/src/lib/analytics-query.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/analytics-schema.ts` |  | `apps/web/src/lib/analytics-schema.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/lib/annotations.ts` |  | `apps/web/src/lib/annotations.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/api-key.ts` |  | `apps/web/src/lib/api-key.ts` | mapping.md | 3 | no |
| shared | `apps/umami/src/lib/api-url.ts` |  | `apps/web/src/lib/api-url.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/app-secret.ts` |  | `apps/web/src/lib/app-secret.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/auth.ts` |  | `apps/web/src/lib/auth.ts` | mapping.md | 55 | no |
| shared | `apps/umami/src/lib/boardComponentCompatibility.ts` |  | `apps/web/src/lib/boardComponentCompatibility.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/lib/boards.ts` |  | `apps/web/src/lib/boards.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/lib/charts.ts` |  | `apps/web/src/lib/charts.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/lib/clickhouse.ts` |  | `apps/web/src/lib/clickhouse.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/lib/client.ts` |  | `apps/web/src/lib/client.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/lib/collection-session.ts` |  | `apps/web/src/lib/collection-session.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/lib/colors.ts` |  | `apps/web/src/lib/colors.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/lib/config.ts` |  | `apps/web/src/lib/config.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/lib/constants.ts` |  | `apps/web/src/lib/constants.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/cors.ts` |  | `apps/web/src/lib/cors.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/country-codes.ts` |  | `apps/web/src/lib/country-codes.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/crypto.ts` |  | `apps/web/src/lib/crypto.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/lib/csp.ts` |  | `apps/web/src/lib/csp.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/data.ts` |  | `apps/web/src/lib/data.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/lib/date.ts` |  | `apps/web/src/lib/date.ts` | mapping.md | 38 | no |
| shared | `apps/umami/src/lib/db.ts` |  | `apps/web/src/lib/db.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/detect.ts` |  | `apps/web/src/lib/detect.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/lib/entity.ts` |  | `apps/web/src/lib/entity.ts` | mapping.md | 63 | no |
| shared | `apps/umami/src/lib/errors/access.ts` |  | `apps/web/src/lib/errors/access.ts` | mapping.md | 162 | no |
| shared | `apps/umami/src/lib/errors/collect.ts` |  | `apps/web/src/lib/errors/collect.ts` | mapping.md | 62 | no |
| shared | `apps/umami/src/lib/errors/metrics.ts` |  | `apps/web/src/lib/errors/metrics.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/errors/normalize.ts` |  | `apps/web/src/lib/errors/normalize.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/lib/errors/schema.ts` |  | `apps/web/src/lib/errors/schema.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/fetch.ts` |  | `apps/web/src/lib/fetch.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/lib/filters.ts` |  | `apps/web/src/lib/filters.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/flags.ts` |  | `apps/web/src/lib/flags.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/format.ts` |  | `apps/web/src/lib/format.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/lib/generate.ts` |  | `apps/web/src/lib/generate.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/get-base-url.ts` |  | `apps/web/src/lib/get-base-url.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/lib/ip.ts` |  | `apps/web/src/lib/ip.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/jwt.ts` |  | `apps/web/src/lib/jwt.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/lib/kafka.ts` |  | `apps/web/src/lib/kafka.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/lib/lang.ts` |  | `apps/web/src/lib/lang.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/load.ts` |  | `apps/web/src/lib/load.ts` | mapping.md | 143 | no |
| shared | `apps/umami/src/lib/mcp/auth.ts` |  | `apps/web/src/lib/mcp/auth.ts` | mapping.md | 56 | no |
| shared | `apps/umami/src/lib/mcp/dispatch.ts` |  | `apps/web/src/lib/mcp/dispatch.ts` | mapping.md | 217 | no |
| shared | `apps/umami/src/lib/params.ts` |  | `apps/web/src/lib/params.ts` | mapping.md | 39 | no |
| shared | `apps/umami/src/lib/password.ts` |  | `apps/web/src/lib/password.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/prisma.ts` |  | `apps/web/src/lib/prisma.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/lib/recorder.ts` |  | `apps/web/src/lib/recorder.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/redis.ts` |  | `apps/web/src/lib/redis.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/replay.ts` |  | `apps/web/src/lib/replay.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/request.ts` |  | `apps/web/src/lib/request.ts` | mapping.md | 150 | no |
| shared | `apps/umami/src/lib/response.ts` |  | `apps/web/src/lib/response.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/return-url.ts` |  | `apps/web/src/lib/return-url.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/lib/schema.ts` |  | `apps/web/src/lib/schema.ts` | mapping.md | 39 | no |
| shared | `apps/umami/src/lib/search.ts` |  | `apps/web/src/lib/search.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/share.ts` |  | `apps/web/src/lib/share.ts` | mapping.md | 39 | no |
| shared | `apps/umami/src/lib/sort.ts` |  | `apps/web/src/lib/sort.ts` | mapping.md | 39 | no |
| shared | `apps/umami/src/lib/storage.ts` |  | `apps/web/src/lib/storage.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/subscription.ts` |  | `apps/web/src/lib/subscription.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/two-factor/backup-codes.ts` |  | `apps/web/src/lib/two-factor/backup-codes.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/two-factor/crypto.ts` |  | `apps/web/src/lib/two-factor/crypto.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/two-factor/policy.ts` |  | `apps/web/src/lib/two-factor/policy.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/lib/two-factor/rate-limit.ts` |  | `apps/web/src/lib/two-factor/rate-limit.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/lib/two-factor/replay-prevention.ts` |  | `apps/web/src/lib/two-factor/replay-prevention.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/lib/two-factor/totp.ts` |  | `apps/web/src/lib/two-factor/totp.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/types.ts` |  | `apps/web/src/lib/types.ts` | mapping.md | 38 | no |
| shared | `apps/umami/src/lib/url.ts` |  | `apps/web/src/lib/url.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/lib/utils.ts` |  | `apps/web/src/lib/utils.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/permissions/board.ts` |  | `apps/web/src/permissions/board.ts` | mapping.md | 153 | no |
| shared | `apps/umami/src/permissions/entity.ts` |  | `apps/web/src/permissions/entity.ts` | mapping.md | 150 | no |
| shared | `apps/umami/src/permissions/index.ts` |  | `apps/web/src/permissions/index.ts` | mapping.md | 159 | no |
| shared | `apps/umami/src/permissions/link.ts` |  | `apps/web/src/permissions/link.ts` | mapping.md | 149 | no |
| shared | `apps/umami/src/permissions/pixel.ts` |  | `apps/web/src/permissions/pixel.ts` | mapping.md | 149 | no |
| shared | `apps/umami/src/permissions/report.ts` |  | `apps/web/src/permissions/report.ts` | mapping.md | 152 | no |
| shared | `apps/umami/src/permissions/share.ts` |  | `apps/web/src/permissions/share.ts` | mapping.md | 151 | no |
| shared | `apps/umami/src/permissions/team.ts` |  | `apps/web/src/permissions/team.ts` | mapping.md | 149 | no |
| shared | `apps/umami/src/permissions/user.ts` |  | `apps/web/src/permissions/user.ts` | mapping.md | 39 | no |
| shared | `apps/umami/src/permissions/website.ts` |  | `apps/web/src/permissions/website.ts` | mapping.md | 150 | no |
| shared | `apps/umami/src/queries/prisma/annotation.ts` |  | `apps/web/src/queries/prisma/annotation.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/queries/prisma/apiKey.ts` |  | `apps/web/src/queries/prisma/apiKey.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/queries/prisma/board.ts` |  | `apps/web/src/queries/prisma/board.ts` | mapping.md | 44 | no |
| shared | `apps/umami/src/queries/prisma/index.ts` |  | `apps/web/src/queries/prisma/index.ts` | mapping.md | 62 | no |
| shared | `apps/umami/src/queries/prisma/link.ts` |  | `apps/web/src/queries/prisma/link.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/prisma/pixel.ts` |  | `apps/web/src/queries/prisma/pixel.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/prisma/report.ts` |  | `apps/web/src/queries/prisma/report.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/queries/prisma/segment.ts` |  | `apps/web/src/queries/prisma/segment.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/queries/prisma/session.ts` |  | `apps/web/src/queries/prisma/session.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/queries/prisma/sessionReplay.ts` |  | `apps/web/src/queries/prisma/sessionReplay.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/prisma/share.ts` |  | `apps/web/src/queries/prisma/share.ts` | mapping.md | 41 | no |
| shared | `apps/umami/src/queries/prisma/team.ts` |  | `apps/web/src/queries/prisma/team.ts` | mapping.md | 48 | no |
| shared | `apps/umami/src/queries/prisma/teamUser.ts` |  | `apps/web/src/queries/prisma/teamUser.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/prisma/user.ts` |  | `apps/web/src/queries/prisma/user.ts` | mapping.md | 44 | no |
| shared | `apps/umami/src/queries/prisma/website.ts` |  | `apps/web/src/queries/prisma/website.ts` | mapping.md | 45 | no |
| shared | `apps/umami/src/queries/sql/attribution/getAttribution.ts` |  | `apps/web/src/queries/sql/attribution/getAttribution.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/breakdown/getBreakdown.ts` |  | `apps/web/src/queries/sql/breakdown/getBreakdown.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/errors/query.ts` |  | `apps/web/src/queries/sql/errors/query.ts` | mapping.md | 44 | no |
| shared | `apps/umami/src/queries/sql/errors/store.ts` |  | `apps/web/src/queries/sql/errors/store.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/queries/sql/events/getEventData.ts` |  | `apps/web/src/queries/sql/events/getEventData.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataArraySeries.ts` |  | `apps/web/src/queries/sql/events/getEventDataArraySeries.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataById.ts` |  | `apps/web/src/queries/sql/events/getEventDataById.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataDateSeries.ts` |  | `apps/web/src/queries/sql/events/getEventDataDateSeries.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataEvents.ts` |  | `apps/web/src/queries/sql/events/getEventDataEvents.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataFields.ts` |  | `apps/web/src/queries/sql/events/getEventDataFields.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataNumericSeries.ts` |  | `apps/web/src/queries/sql/events/getEventDataNumericSeries.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataNumericStats.ts` |  | `apps/web/src/queries/sql/events/getEventDataNumericStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataPivot.ts` |  | `apps/web/src/queries/sql/events/getEventDataPivot.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataProperties.ts` |  | `apps/web/src/queries/sql/events/getEventDataProperties.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataPropertySeries.ts` |  | `apps/web/src/queries/sql/events/getEventDataPropertySeries.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataStats.ts` |  | `apps/web/src/queries/sql/events/getEventDataStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataUsage.ts` |  | `apps/web/src/queries/sql/events/getEventDataUsage.ts` | mapping.md | 42 | no |
| shared | `apps/umami/src/queries/sql/events/getEventDataValues.ts` |  | `apps/web/src/queries/sql/events/getEventDataValues.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventExpandedMetrics.ts` |  | `apps/web/src/queries/sql/events/getEventExpandedMetrics.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventMetrics.ts` |  | `apps/web/src/queries/sql/events/getEventMetrics.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventStats.ts` |  | `apps/web/src/queries/sql/events/getEventStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getEventUsage.ts` |  | `apps/web/src/queries/sql/events/getEventUsage.ts` | mapping.md | 42 | no |
| shared | `apps/umami/src/queries/sql/events/getWebsiteEvents.ts` |  | `apps/web/src/queries/sql/events/getWebsiteEvents.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/getWebsiteEventStats.ts` |  | `apps/web/src/queries/sql/events/getWebsiteEventStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/events/saveEvent.ts` |  | `apps/web/src/queries/sql/events/saveEvent.ts` | mapping.md | 50 | no |
| shared | `apps/umami/src/queries/sql/events/saveEventData.ts` |  | `apps/web/src/queries/sql/events/saveEventData.ts` | mapping.md | 48 | no |
| shared | `apps/umami/src/queries/sql/events/saveRevenue.ts` |  | `apps/web/src/queries/sql/events/saveRevenue.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/queries/sql/funnels/getFunnel.ts` |  | `apps/web/src/queries/sql/funnels/getFunnel.ts` | mapping.md | 44 | no |
| shared | `apps/umami/src/queries/sql/getActiveVisitors.ts` |  | `apps/web/src/queries/sql/getActiveVisitors.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/getChannelExpandedMetrics.ts` |  | `apps/web/src/queries/sql/getChannelExpandedMetrics.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/getChannelMetrics.ts` |  | `apps/web/src/queries/sql/getChannelMetrics.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/getRealtimeActivity.ts` |  | `apps/web/src/queries/sql/getRealtimeActivity.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/getRealtimeData.ts` |  | `apps/web/src/queries/sql/getRealtimeData.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/queries/sql/getValues.ts` |  | `apps/web/src/queries/sql/getValues.ts` | mapping.md | 44 | no |
| shared | `apps/umami/src/queries/sql/getWebsiteDateRange.ts` |  | `apps/web/src/queries/sql/getWebsiteDateRange.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/getWebsiteListCharts.ts` |  | `apps/web/src/queries/sql/getWebsiteListCharts.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/getWebsiteStats.ts` |  | `apps/web/src/queries/sql/getWebsiteStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/getWeeklyTraffic.ts` |  | `apps/web/src/queries/sql/getWeeklyTraffic.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/goals/getGoal.ts` |  | `apps/web/src/queries/sql/goals/getGoal.ts` | mapping.md | 44 | no |
| shared | `apps/umami/src/queries/sql/heatmap/extractHeatmapEvents.ts` |  | `apps/web/src/queries/sql/heatmap/extractHeatmapEvents.ts` | mapping.md | 1 | no |
| shared | `apps/umami/src/queries/sql/heatmap/getHeatmap.ts` |  | `apps/web/src/queries/sql/heatmap/getHeatmap.ts` | mapping.md | 65 | no |
| shared | `apps/umami/src/queries/sql/heatmap/saveHeatmapEvents.ts` |  | `apps/web/src/queries/sql/heatmap/saveHeatmapEvents.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/queries/sql/index.ts` |  | `apps/web/src/queries/sql/index.ts` | mapping.md | 142 | no |
| shared | `apps/umami/src/queries/sql/journeys/getJourney.ts` |  | `apps/web/src/queries/sql/journeys/getJourney.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/pageviews/getPageviewExpandedMetrics.ts` |  | `apps/web/src/queries/sql/pageviews/getPageviewExpandedMetrics.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/pageviews/getPageviewMetrics.ts` |  | `apps/web/src/queries/sql/pageviews/getPageviewMetrics.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/pageviews/getPageviewStats.ts` |  | `apps/web/src/queries/sql/pageviews/getPageviewStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/performance/getPerformance.ts` |  | `apps/web/src/queries/sql/performance/getPerformance.ts` | mapping.md | 45 | no |
| shared | `apps/umami/src/queries/sql/performance/getPerformanceChart.ts` |  | `apps/web/src/queries/sql/performance/getPerformanceChart.ts` | mapping.md | 45 | no |
| shared | `apps/umami/src/queries/sql/performance/getPerformanceMetrics.ts` |  | `apps/web/src/queries/sql/performance/getPerformanceMetrics.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/queries/sql/performance/getPerformanceStats.ts` |  | `apps/web/src/queries/sql/performance/getPerformanceStats.ts` | mapping.md | 45 | no |
| shared | `apps/umami/src/queries/sql/replays/getReplayChunks.ts` |  | `apps/web/src/queries/sql/replays/getReplayChunks.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/replays/getReplayDistinctIds.ts` |  | `apps/web/src/queries/sql/replays/getReplayDistinctIds.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/replays/getSessionReplays.ts` |  | `apps/web/src/queries/sql/replays/getSessionReplays.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/replays/saveRecording.ts` |  | `apps/web/src/queries/sql/replays/saveRecording.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/queries/sql/retention/getRetention.ts` |  | `apps/web/src/queries/sql/retention/getRetention.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/revenue/getRevenueChart.ts` |  | `apps/web/src/queries/sql/revenue/getRevenueChart.ts` | mapping.md | 44 | no |
| shared | `apps/umami/src/queries/sql/revenue/getRevenueMetrics.ts` |  | `apps/web/src/queries/sql/revenue/getRevenueMetrics.ts` | mapping.md | 45 | no |
| shared | `apps/umami/src/queries/sql/revenue/getRevenueSessions.ts` |  | `apps/web/src/queries/sql/revenue/getRevenueSessions.ts` | mapping.md | 44 | no |
| shared | `apps/umami/src/queries/sql/revenue/getRevenueStats.ts` |  | `apps/web/src/queries/sql/revenue/getRevenueStats.ts` | mapping.md | 45 | no |
| shared | `apps/umami/src/queries/sql/revenue/importedRevenue.ts` |  | `apps/web/src/queries/sql/revenue/importedRevenue.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/queries/sql/sessions/createSession.ts` |  | `apps/web/src/queries/sql/sessions/createSession.ts` | mapping.md | 42 | no |
| shared | `apps/umami/src/queries/sql/sessions/getLinkedDistinctIds.ts` |  | `apps/web/src/queries/sql/sessions/getLinkedDistinctIds.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getLinkedSessionIds.ts` |  | `apps/web/src/queries/sql/sessions/getLinkedSessionIds.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionActivity.ts` |  | `apps/web/src/queries/sql/sessions/getSessionActivity.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionData.ts` |  | `apps/web/src/queries/sql/sessions/getSessionData.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataActivityStats.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataActivityStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataArraySeries.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataArraySeries.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataDateSeries.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataDateSeries.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataNumericSeries.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataNumericSeries.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataNumericStats.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataNumericStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataPivot.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataPivot.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataProperties.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataProperties.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataPropertySeries.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataPropertySeries.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionDataValues.ts` |  | `apps/web/src/queries/sql/sessions/getSessionDataValues.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionExpandedMetrics.ts` |  | `apps/web/src/queries/sql/sessions/getSessionExpandedMetrics.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionMetrics.ts` |  | `apps/web/src/queries/sql/sessions/getSessionMetrics.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getSessionStats.ts` |  | `apps/web/src/queries/sql/sessions/getSessionStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getWebsiteSession.ts` |  | `apps/web/src/queries/sql/sessions/getWebsiteSession.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getWebsiteSessions.ts` |  | `apps/web/src/queries/sql/sessions/getWebsiteSessions.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/getWebsiteSessionStats.ts` |  | `apps/web/src/queries/sql/sessions/getWebsiteSessionStats.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/queries/sql/sessions/saveSessionData.ts` |  | `apps/web/src/queries/sql/sessions/saveSessionData.ts` | mapping.md | 48 | no |
| shared | `apps/umami/src/queries/sql/sessions/saveSessionLink.ts` |  | `apps/web/src/queries/sql/sessions/saveSessionLink.ts` | mapping.md | 45 | no |
| shared | `apps/umami/src/queries/sql/sessions/tryClaimAnonymousSession.ts` |  | `apps/web/src/queries/sql/sessions/tryClaimAnonymousSession.ts` | mapping.md | 46 | no |
| shared | `apps/umami/src/queries/sql/sessions/updateSession.ts` |  | `apps/web/src/queries/sql/sessions/updateSession.ts` | mapping.md | 44 | no |
| shared | `apps/umami/src/queries/sql/utm/getUTM.ts` |  | `apps/web/src/queries/sql/utm/getUTM.ts` | mapping.md | 43 | no |
| shared | `apps/umami/src/store/app.ts` |  | `apps/web/src/store/app.ts` | mapping.md | 40 | no |
| shared | `apps/umami/src/store/replays.ts` |  | `apps/web/src/store/replays.ts` | mapping.md | 0 | no |
| shared | `apps/umami/src/store/version.ts` |  | `apps/web/src/store/version.ts` | mapping.md | 2 | no |
| shared | `apps/umami/src/tracker/error-utils.ts` |  | `apps/web/src/tracker/error-utils.ts` | mapping.md | 0 | no |
| route | `apps/umami/src/app/.well-known/vercel/flags/route.ts` | /.well-known/vercel/flags (GET) | `apps/web/src/routes/.well-known/vercel/flags/route.ts` | mapping.md#route-handlers | 1 | no |
| route | `apps/umami/src/app/(collect)/p/[slug]/route.ts` | /p/:slug (GET) | `apps/web/src/routes/p/[slug]/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/(collect)/q/[slug]/route.ts` | /q/:slug (GET) | `apps/web/src/routes/q/[slug]/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/[reportId]/route.ts` | /compat/api/reports/:reportId (GET, POST, DELETE) | `apps/web/src/routes/compat/api/reports/[reportId]/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/attribution/route.ts` | /compat/api/reports/attribution (POST) | `apps/web/src/routes/compat/api/reports/attribution/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/breakdown/route.ts` | /compat/api/reports/breakdown (POST) | `apps/web/src/routes/compat/api/reports/breakdown/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/funnel/route.ts` | /compat/api/reports/funnel (POST) | `apps/web/src/routes/compat/api/reports/funnel/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/goal/route.ts` | /compat/api/reports/goal (POST) | `apps/web/src/routes/compat/api/reports/goal/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/heatmap/route.ts` | /compat/api/reports/heatmap (POST) | `apps/web/src/routes/compat/api/reports/heatmap/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/journey/route.ts` | /compat/api/reports/journey (POST) | `apps/web/src/routes/compat/api/reports/journey/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/performance/route.ts` | /compat/api/reports/performance (POST) | `apps/web/src/routes/compat/api/reports/performance/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/retention/route.ts` | /compat/api/reports/retention (POST) | `apps/web/src/routes/compat/api/reports/retention/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/revenue/route.ts` | /compat/api/reports/revenue (POST) | `apps/web/src/routes/compat/api/reports/revenue/route.ts` | mapping.md#route-handlers | 167 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/route.ts` | /compat/api/reports (GET, POST) | `apps/web/src/routes/compat/api/reports/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/(compat)/compat/api/reports/utm/route.ts` | /compat/api/reports/utm (POST) | `apps/web/src/routes/compat/api/reports/utm/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/(compat)/compat/api/websites/[websiteId]/reports/route.ts` | /compat/api/websites/:websiteId/reports (GET) | `apps/web/src/routes/compat/api/websites/[websiteId]/reports/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/2fa/disable/route.ts` | /api/2fa/disable (POST) | `apps/web/src/api/2fa/disable/route.ts` | mapping.md#route-handlers | 155 | no |
| route | `apps/umami/src/app/api/2fa/setup/cancel/route.ts` | /api/2fa/setup/cancel (POST) | `apps/web/src/api/2fa/setup/cancel/route.ts` | mapping.md#route-handlers | 151 | no |
| route | `apps/umami/src/app/api/2fa/setup/confirm/route.ts` | /api/2fa/setup/confirm (POST) | `apps/web/src/api/2fa/setup/confirm/route.ts` | mapping.md#route-handlers | 156 | no |
| route | `apps/umami/src/app/api/2fa/setup/initiate/route.ts` | /api/2fa/setup/initiate (POST) | `apps/web/src/api/2fa/setup/initiate/route.ts` | mapping.md#route-handlers | 153 | no |
| route | `apps/umami/src/app/api/2fa/status/route.ts` | /api/2fa/status (GET) | `apps/web/src/api/2fa/status/route.ts` | mapping.md#route-handlers | 153 | no |
| route | `apps/umami/src/app/api/2fa/verify/route.ts` | /api/2fa/verify (POST) | `apps/web/src/api/2fa/verify/route.ts` | mapping.md#route-handlers | 156 | no |
| route | `apps/umami/src/app/api/admin/2fa/global/route.ts` | /api/admin/2fa/global (POST) | `apps/web/src/api/admin/2fa/global/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/admin/teams/[teamId]/2fa/route.ts` | /api/admin/teams/:teamId/2fa (POST) | `apps/web/src/api/admin/teams/[teamId]/2fa/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/admin/teams/route.ts` | /api/admin/teams (GET) | `apps/web/src/api/admin/teams/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/admin/users/[userId]/2fa/route.ts` | /api/admin/users/:userId/2fa (GET, POST, DELETE) | `apps/web/src/api/admin/users/[userId]/2fa/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/admin/users/route.ts` | /api/admin/users (GET) | `apps/web/src/api/admin/users/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/admin/websites/route.ts` | /api/admin/websites (GET) | `apps/web/src/api/admin/websites/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/auth/login/route.ts` | /api/auth/login (POST) | `apps/web/src/api/auth/login/route.ts` | mapping.md#route-handlers | 154 | no |
| route | `apps/umami/src/app/api/auth/logout/route.ts` | /api/auth/logout (POST) | `apps/web/src/api/auth/logout/route.ts` | mapping.md#route-handlers | 151 | no |
| route | `apps/umami/src/app/api/auth/sso/route.ts` | /api/auth/sso (POST) | `apps/web/src/api/auth/sso/route.ts` | mapping.md#route-handlers | 151 | no |
| route | `apps/umami/src/app/api/auth/subscription/route.ts` | /api/auth/subscription (GET) | `apps/web/src/api/auth/subscription/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/auth/verify/route.ts` | /api/auth/verify (POST) | `apps/web/src/api/auth/verify/route.ts` | mapping.md#route-handlers | 151 | no |
| route | `apps/umami/src/app/api/batch/route.ts` | /api/batch (POST) | `apps/web/src/api/batch/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/boards/[boardId]/clone/route.ts` | /api/boards/:boardId/clone (POST) | `apps/web/src/api/boards/[boardId]/clone/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/boards/[boardId]/route.ts` | /api/boards/:boardId (GET, POST, DELETE) | `apps/web/src/api/boards/[boardId]/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/boards/[boardId]/shares/route.ts` | /api/boards/:boardId/shares (GET, POST) | `apps/web/src/api/boards/[boardId]/shares/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/boards/route.ts` | /api/boards (GET, POST) | `apps/web/src/api/boards/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/dashboard/route.ts` | /api/dashboard (GET, POST) | `apps/web/src/api/dashboard/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/heartbeat/route.ts` | /api/heartbeat (GET) | `apps/web/src/api/heartbeat/route.ts` | mapping.md#route-handlers | 0 | no |
| route | `apps/umami/src/app/api/links/[linkId]/route.ts` | /api/links/:linkId (GET, POST, DELETE) | `apps/web/src/api/links/[linkId]/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/links/[linkId]/shares/route.ts` | /api/links/:linkId/shares (GET, POST) | `apps/web/src/api/links/[linkId]/shares/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/links/charts/route.ts` | /api/links/charts (GET) | `apps/web/src/api/links/charts/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/links/route.ts` | /api/links (GET, POST) | `apps/web/src/api/links/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/me/api-keys/[keyId]/route.ts` | /api/me/api-keys/:keyId (DELETE) | `apps/web/src/api/me/api-keys/[keyId]/route.ts` | mapping.md#route-handlers | 151 | no |
| route | `apps/umami/src/app/api/me/api-keys/route.ts` | /api/me/api-keys (GET, POST) | `apps/web/src/api/me/api-keys/route.ts` | mapping.md#route-handlers | 151 | no |
| route | `apps/umami/src/app/api/me/password/route.ts` | /api/me/password (POST) | `apps/web/src/api/me/password/route.ts` | mapping.md#route-handlers | 151 | no |
| route | `apps/umami/src/app/api/me/route.ts` | /api/me (GET) | `apps/web/src/api/me/route.ts` | mapping.md#route-handlers | 151 | no |
| route | `apps/umami/src/app/api/me/teams/route.ts` | /api/me/teams (GET) | `apps/web/src/api/me/teams/route.ts` | mapping.md#route-handlers | 152 | no |
| route | `apps/umami/src/app/api/me/websites/route.ts` | /api/me/websites (GET) | `apps/web/src/api/me/websites/route.ts` | mapping.md#route-handlers | 152 | no |
| route | `apps/umami/src/app/api/pixels/[pixelId]/route.ts` | /api/pixels/:pixelId (GET, POST, DELETE) | `apps/web/src/api/pixels/[pixelId]/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/pixels/[pixelId]/shares/route.ts` | /api/pixels/:pixelId/shares (GET, POST) | `apps/web/src/api/pixels/[pixelId]/shares/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/pixels/charts/route.ts` | /api/pixels/charts (GET) | `apps/web/src/api/pixels/charts/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/pixels/route.ts` | /api/pixels (GET, POST) | `apps/web/src/api/pixels/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/realtime/[websiteId]/route.ts` | /api/realtime/:websiteId (GET) | `apps/web/src/api/realtime/[websiteId]/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/record/route.ts` | /api/record (OPTIONS, POST) | `apps/web/src/api/record/route.ts` | mapping.md#route-handlers | 158 | no |
| route | `apps/umami/src/app/api/scripts/telemetry/route.ts` | /api/scripts/telemetry (GET) | `apps/web/src/api/scripts/telemetry/route.ts` | mapping.md#route-handlers | 1 | no |
| route | `apps/umami/src/app/api/send/route.ts` | /api/send (POST) | `apps/web/src/api/send/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/share/[slug]/route.ts` | /api/share/:slug (GET) | `apps/web/src/api/share/[slug]/route.ts` | mapping.md#route-handlers | 161 | no |
| route | `apps/umami/src/app/api/share/id/[shareId]/route.ts` | /api/share/id/:shareId (GET, POST, DELETE) | `apps/web/src/api/share/id/[shareId]/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/share/route.ts` | /api/share (POST) | `apps/web/src/api/share/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/teams/[teamId]/boards/route.ts` | /api/teams/:teamId/boards (GET) | `apps/web/src/api/teams/[teamId]/boards/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/teams/[teamId]/links/route.ts` | /api/teams/:teamId/links (GET) | `apps/web/src/api/teams/[teamId]/links/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/teams/[teamId]/pixels/route.ts` | /api/teams/:teamId/pixels (GET) | `apps/web/src/api/teams/[teamId]/pixels/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/teams/[teamId]/route.ts` | /api/teams/:teamId (GET, POST, DELETE) | `apps/web/src/api/teams/[teamId]/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/teams/[teamId]/users/[userId]/route.ts` | /api/teams/:teamId/users/:userId (GET, POST, DELETE) | `apps/web/src/api/teams/[teamId]/users/[userId]/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/teams/[teamId]/users/route.ts` | /api/teams/:teamId/users (GET, POST) | `apps/web/src/api/teams/[teamId]/users/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/teams/[teamId]/websites/route.ts` | /api/teams/:teamId/websites (GET) | `apps/web/src/api/teams/[teamId]/websites/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/teams/join/route.ts` | /api/teams/join (POST) | `apps/web/src/api/teams/join/route.ts` | mapping.md#route-handlers | 151 | no |
| route | `apps/umami/src/app/api/teams/route.ts` | /api/teams (GET, POST) | `apps/web/src/api/teams/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/users/[userId]/route.ts` | /api/users/:userId (GET, POST, DELETE) | `apps/web/src/api/users/[userId]/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/users/[userId]/teams/route.ts` | /api/users/:userId/teams (GET) | `apps/web/src/api/users/[userId]/teams/route.ts` | mapping.md#route-handlers | 152 | no |
| route | `apps/umami/src/app/api/users/[userId]/websites/route.ts` | /api/users/:userId/websites (GET) | `apps/web/src/api/users/[userId]/websites/route.ts` | mapping.md#route-handlers | 152 | no |
| route | `apps/umami/src/app/api/users/route.ts` | /api/users (POST) | `apps/web/src/api/users/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/active/route.ts` | /api/websites/:websiteId/active (GET) | `apps/web/src/api/websites/[websiteId]/active/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/annotations/[annotationId]/route.ts` | /api/websites/:websiteId/annotations/:annotationId (GET, POST, DELETE) | `apps/web/src/api/websites/[websiteId]/annotations/[annotationId]/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/annotations/route.ts` | /api/websites/:websiteId/annotations (GET, POST) | `apps/web/src/api/websites/[websiteId]/annotations/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/attribution/route.ts` | /api/websites/:websiteId/attribution (GET) | `apps/web/src/api/websites/[websiteId]/attribution/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/breakdown/route.ts` | /api/websites/:websiteId/breakdown (GET) | `apps/web/src/api/websites/[websiteId]/breakdown/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/daterange/route.ts` | /api/websites/:websiteId/daterange (GET) | `apps/web/src/api/websites/[websiteId]/daterange/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/errors/[issueId]/events/[eventId]/route.ts` | /api/websites/:websiteId/errors/:issueId/events/:eventId (GET) | `apps/web/src/api/websites/[websiteId]/errors/[issueId]/events/[eventId]/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/errors/[issueId]/events/route.ts` | /api/websites/:websiteId/errors/:issueId/events (GET) | `apps/web/src/api/websites/[websiteId]/errors/[issueId]/events/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/errors/[issueId]/route.ts` | /api/websites/:websiteId/errors/:issueId (GET, PATCH) | `apps/web/src/api/websites/[websiteId]/errors/[issueId]/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/errors/[issueId]/values/route.ts` | /api/websites/:websiteId/errors/:issueId/values (GET) | `apps/web/src/api/websites/[websiteId]/errors/[issueId]/values/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/errors/route.ts` | /api/websites/:websiteId/errors (GET) | `apps/web/src/api/websites/[websiteId]/errors/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/errors/stats/route.ts` | /api/websites/:websiteId/errors/stats (GET) | `apps/web/src/api/websites/[websiteId]/errors/stats/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/errors/values/route.ts` | /api/websites/:websiteId/errors/values (GET) | `apps/web/src/api/websites/[websiteId]/errors/values/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/array-series/route.ts` | /api/websites/:websiteId/event-data-pivot/array-series (GET) | `apps/web/src/api/websites/[websiteId]/event-data-pivot/array-series/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/date-series/route.ts` | /api/websites/:websiteId/event-data-pivot/date-series (GET) | `apps/web/src/api/websites/[websiteId]/event-data-pivot/date-series/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/numeric-series/route.ts` | /api/websites/:websiteId/event-data-pivot/numeric-series (GET) | `apps/web/src/api/websites/[websiteId]/event-data-pivot/numeric-series/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/numeric-stats/route.ts` | /api/websites/:websiteId/event-data-pivot/numeric-stats (GET) | `apps/web/src/api/websites/[websiteId]/event-data-pivot/numeric-stats/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/property-series/route.ts` | /api/websites/:websiteId/event-data-pivot/property-series (GET) | `apps/web/src/api/websites/[websiteId]/event-data-pivot/property-series/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/route.ts` | /api/websites/:websiteId/event-data-pivot (GET) | `apps/web/src/api/websites/[websiteId]/event-data-pivot/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data/[eventId]/route.ts` | /api/websites/:websiteId/event-data/:eventId (GET) | `apps/web/src/api/websites/[websiteId]/event-data/[eventId]/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data/events/route.ts` | /api/websites/:websiteId/event-data/events (GET) | `apps/web/src/api/websites/[websiteId]/event-data/events/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data/fields/route.ts` | /api/websites/:websiteId/event-data/fields (GET) | `apps/web/src/api/websites/[websiteId]/event-data/fields/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data/properties/route.ts` | /api/websites/:websiteId/event-data/properties (GET) | `apps/web/src/api/websites/[websiteId]/event-data/properties/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data/route.ts` | /api/websites/:websiteId/event-data (GET) | `apps/web/src/api/websites/[websiteId]/event-data/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data/stats/route.ts` | /api/websites/:websiteId/event-data/stats (GET) | `apps/web/src/api/websites/[websiteId]/event-data/stats/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/event-data/values/route.ts` | /api/websites/:websiteId/event-data/values (GET) | `apps/web/src/api/websites/[websiteId]/event-data/values/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/events/route.ts` | /api/websites/:websiteId/events (GET) | `apps/web/src/api/websites/[websiteId]/events/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/events/series/route.ts` | /api/websites/:websiteId/events/series (GET) | `apps/web/src/api/websites/[websiteId]/events/series/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/events/stats/route.ts` | /api/websites/:websiteId/events/stats (GET) | `apps/web/src/api/websites/[websiteId]/events/stats/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/export/route.ts` | /api/websites/:websiteId/export (GET) | `apps/web/src/api/websites/[websiteId]/export/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/breakdown/route.ts` | /api/websites/:websiteId/funnels/:funnelId/breakdown (GET) | `apps/web/src/api/websites/[websiteId]/funnels/[funnelId]/breakdown/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/chart/route.ts` | /api/websites/:websiteId/funnels/:funnelId/chart (GET) | `apps/web/src/api/websites/[websiteId]/funnels/[funnelId]/chart/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/route.ts` | /api/websites/:websiteId/funnels/:funnelId (GET, POST, DELETE) | `apps/web/src/api/websites/[websiteId]/funnels/[funnelId]/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/stats/route.ts` | /api/websites/:websiteId/funnels/:funnelId/stats (GET) | `apps/web/src/api/websites/[websiteId]/funnels/[funnelId]/stats/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/times/route.ts` | /api/websites/:websiteId/funnels/:funnelId/times (GET) | `apps/web/src/api/websites/[websiteId]/funnels/[funnelId]/times/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/funnels/route.ts` | /api/websites/:websiteId/funnels (GET, POST) | `apps/web/src/api/websites/[websiteId]/funnels/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/funnels/stats/route.ts` | /api/websites/:websiteId/funnels/stats (GET) | `apps/web/src/api/websites/[websiteId]/funnels/stats/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/breakdown/route.ts` | /api/websites/:websiteId/goals/:goalId/breakdown (GET) | `apps/web/src/api/websites/[websiteId]/goals/[goalId]/breakdown/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/chart/route.ts` | /api/websites/:websiteId/goals/:goalId/chart (GET) | `apps/web/src/api/websites/[websiteId]/goals/[goalId]/chart/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/route.ts` | /api/websites/:websiteId/goals/:goalId (GET, POST, DELETE) | `apps/web/src/api/websites/[websiteId]/goals/[goalId]/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/stats/route.ts` | /api/websites/:websiteId/goals/:goalId/stats (GET) | `apps/web/src/api/websites/[websiteId]/goals/[goalId]/stats/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/summary/route.ts` | /api/websites/:websiteId/goals/:goalId/summary (GET) | `apps/web/src/api/websites/[websiteId]/goals/[goalId]/summary/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/goals/route.ts` | /api/websites/:websiteId/goals (GET, POST) | `apps/web/src/api/websites/[websiteId]/goals/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/goals/stats/route.ts` | /api/websites/:websiteId/goals/stats (GET) | `apps/web/src/api/websites/[websiteId]/goals/stats/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/heatmaps/route.ts` | /api/websites/:websiteId/heatmaps (GET) | `apps/web/src/api/websites/[websiteId]/heatmaps/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/journeys/route.ts` | /api/websites/:websiteId/journeys (GET) | `apps/web/src/api/websites/[websiteId]/journeys/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/metrics/expanded/route.ts` | /api/websites/:websiteId/metrics/expanded (GET) | `apps/web/src/api/websites/[websiteId]/metrics/expanded/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/metrics/route.ts` | /api/websites/:websiteId/metrics (GET) | `apps/web/src/api/websites/[websiteId]/metrics/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/pageviews/route.ts` | /api/websites/:websiteId/pageviews (GET) | `apps/web/src/api/websites/[websiteId]/pageviews/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/performance/chart/route.ts` | /api/websites/:websiteId/performance/chart (GET) | `apps/web/src/api/websites/[websiteId]/performance/chart/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/performance/metrics/route.ts` | /api/websites/:websiteId/performance/metrics (GET) | `apps/web/src/api/websites/[websiteId]/performance/metrics/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/performance/stats/route.ts` | /api/websites/:websiteId/performance/stats (GET) | `apps/web/src/api/websites/[websiteId]/performance/stats/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/recorder/route.ts` | /api/websites/:websiteId/recorder (OPTIONS, GET) | `apps/web/src/api/websites/[websiteId]/recorder/route.ts` | mapping.md#route-handlers | 153 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/replays/[replayId]/route.ts` | /api/websites/:websiteId/replays/:replayId (GET) | `apps/web/src/api/websites/[websiteId]/replays/[replayId]/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/replays/route.ts` | /api/websites/:websiteId/replays (GET) | `apps/web/src/api/websites/[websiteId]/replays/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/replays/saved/[replayId]/route.ts` | /api/websites/:websiteId/replays/saved/:replayId (GET, POST) | `apps/web/src/api/websites/[websiteId]/replays/saved/[replayId]/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/replays/saved/route.ts` | /api/websites/:websiteId/replays/saved (GET) | `apps/web/src/api/websites/[websiteId]/replays/saved/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/reset/route.ts` | /api/websites/:websiteId/reset (POST) | `apps/web/src/api/websites/[websiteId]/reset/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/retention/route.ts` | /api/websites/:websiteId/retention (GET) | `apps/web/src/api/websites/[websiteId]/retention/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/revenue/chart/route.ts` | /api/websites/:websiteId/revenue/chart (GET) | `apps/web/src/api/websites/[websiteId]/revenue/chart/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/revenue/metrics/route.ts` | /api/websites/:websiteId/revenue/metrics (GET) | `apps/web/src/api/websites/[websiteId]/revenue/metrics/route.ts` | mapping.md#route-handlers | 166 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/revenue/sessions/route.ts` | /api/websites/:websiteId/revenue/sessions (GET) | `apps/web/src/api/websites/[websiteId]/revenue/sessions/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/revenue/stats/route.ts` | /api/websites/:websiteId/revenue/stats (GET) | `apps/web/src/api/websites/[websiteId]/revenue/stats/route.ts` | mapping.md#route-handlers | 166 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/route.ts` | /api/websites/:websiteId (GET, POST, DELETE) | `apps/web/src/api/websites/[websiteId]/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/segments/[segmentId]/route.ts` | /api/websites/:websiteId/segments/:segmentId (GET, POST, DELETE) | `apps/web/src/api/websites/[websiteId]/segments/[segmentId]/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/segments/route.ts` | /api/websites/:websiteId/segments (GET, POST) | `apps/web/src/api/websites/[websiteId]/segments/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/session-data-pivot/route.ts` | /api/websites/:websiteId/session-data-pivot (GET) | `apps/web/src/api/websites/[websiteId]/session-data-pivot/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/session-data/array-series/route.ts` | /api/websites/:websiteId/session-data/array-series (GET) | `apps/web/src/api/websites/[websiteId]/session-data/array-series/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/session-data/date-series/route.ts` | /api/websites/:websiteId/session-data/date-series (GET) | `apps/web/src/api/websites/[websiteId]/session-data/date-series/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/session-data/numeric-series/route.ts` | /api/websites/:websiteId/session-data/numeric-series (GET) | `apps/web/src/api/websites/[websiteId]/session-data/numeric-series/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/session-data/numeric-stats/route.ts` | /api/websites/:websiteId/session-data/numeric-stats (GET) | `apps/web/src/api/websites/[websiteId]/session-data/numeric-stats/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/session-data/properties/route.ts` | /api/websites/:websiteId/session-data/properties (GET) | `apps/web/src/api/websites/[websiteId]/session-data/properties/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/session-data/property-series/route.ts` | /api/websites/:websiteId/session-data/property-series (GET) | `apps/web/src/api/websites/[websiteId]/session-data/property-series/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/session-data/stats/route.ts` | /api/websites/:websiteId/session-data/stats (GET) | `apps/web/src/api/websites/[websiteId]/session-data/stats/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/session-data/values/route.ts` | /api/websites/:websiteId/session-data/values (GET) | `apps/web/src/api/websites/[websiteId]/session-data/values/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/activity/route.ts` | /api/websites/:websiteId/sessions/:sessionId/activity (GET) | `apps/web/src/api/websites/[websiteId]/sessions/[sessionId]/activity/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/properties/route.ts` | /api/websites/:websiteId/sessions/:sessionId/properties (GET) | `apps/web/src/api/websites/[websiteId]/sessions/[sessionId]/properties/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/replays/route.ts` | /api/websites/:websiteId/sessions/:sessionId/replays (GET) | `apps/web/src/api/websites/[websiteId]/sessions/[sessionId]/replays/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/route.ts` | /api/websites/:websiteId/sessions/:sessionId (GET, DELETE) | `apps/web/src/api/websites/[websiteId]/sessions/[sessionId]/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/sessions/route.ts` | /api/websites/:websiteId/sessions (GET) | `apps/web/src/api/websites/[websiteId]/sessions/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/sessions/stats/route.ts` | /api/websites/:websiteId/sessions/stats (GET) | `apps/web/src/api/websites/[websiteId]/sessions/stats/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/sessions/weekly/route.ts` | /api/websites/:websiteId/sessions/weekly (GET) | `apps/web/src/api/websites/[websiteId]/sessions/weekly/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/shares/route.ts` | /api/websites/:websiteId/shares (GET, POST) | `apps/web/src/api/websites/[websiteId]/shares/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/stats/route.ts` | /api/websites/:websiteId/stats (GET) | `apps/web/src/api/websites/[websiteId]/stats/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/transfer/route.ts` | /api/websites/:websiteId/transfer (POST) | `apps/web/src/api/websites/[websiteId]/transfer/route.ts` | mapping.md#route-handlers | 162 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/utm/metrics/route.ts` | /api/websites/:websiteId/utm/metrics (GET) | `apps/web/src/api/websites/[websiteId]/utm/metrics/route.ts` | mapping.md#route-handlers | 164 | no |
| route | `apps/umami/src/app/api/websites/[websiteId]/values/route.ts` | /api/websites/:websiteId/values (GET) | `apps/web/src/api/websites/[websiteId]/values/route.ts` | mapping.md#route-handlers | 163 | no |
| route | `apps/umami/src/app/api/websites/charts/route.ts` | /api/websites/charts (GET) | `apps/web/src/api/websites/charts/route.ts` | mapping.md#route-handlers | 154 | no |
| route | `apps/umami/src/app/api/websites/route.ts` | /api/websites (GET, POST) | `apps/web/src/api/websites/route.ts` | mapping.md#route-handlers | 165 | no |
| route | `apps/umami/src/app/mcp/route.ts` | /mcp (OPTIONS, GET, POST, DELETE) | `apps/web/src/routes/mcp/route.ts` | mapping.md#route-handlers | 220 | no |
| layout | `apps/umami/src/app/(main)/admin/layout.tsx` | /admin | `apps/web/src/app/(main)/admin/layout.tsx` | pages.md#layouts | 351 | no |
| layout | `apps/umami/src/app/(main)/layout.tsx` | / | `apps/web/src/app/(main)/layout.tsx` | pages.md#layouts | 376 | no |
| layout | `apps/umami/src/app/(main)/settings/layout.tsx` | /settings | `apps/web/src/app/(main)/settings/layout.tsx` | pages.md#layouts | 351 | no |
| layout | `apps/umami/src/app/(main)/websites/[websiteId]/layout.tsx` | /websites/:websiteId | `apps/web/src/app/(main)/websites/[websiteId]/layout.tsx` | pages.md#layouts | 354 | no |
| layout | `apps/umami/src/app/layout.tsx` | / | `apps/web/src/app/layout.tsx` | pages.md#layouts | 353 | no |
| layout | `apps/umami/src/app/share/[slug]/layout.tsx` | /share/:slug | `apps/web/src/app/share/[slug]/layout.tsx` | pages.md#layouts | 349 | no |
| page | `apps/umami/src/app/(main)/admin/security/page.tsx` | /admin/security | `apps/web/src/app/(main)/admin/security/page.tsx` | pages.md#pages | 352 | no |
| page | `apps/umami/src/app/(main)/admin/teams/[teamId]/page.tsx` | /admin/teams/:teamId | `apps/web/src/app/(main)/admin/teams/[teamId]/page.tsx` | pages.md#pages | 372 | no |
| page | `apps/umami/src/app/(main)/admin/teams/page.tsx` | /admin/teams | `apps/web/src/app/(main)/admin/teams/page.tsx` | pages.md#pages | 364 | no |
| page | `apps/umami/src/app/(main)/admin/users/[userId]/page.tsx` | /admin/users/:userId | `apps/web/src/app/(main)/admin/users/[userId]/page.tsx` | pages.md#pages | 366 | no |
| page | `apps/umami/src/app/(main)/admin/users/page.tsx` | /admin/users | `apps/web/src/app/(main)/admin/users/page.tsx` | pages.md#pages | 362 | no |
| page | `apps/umami/src/app/(main)/admin/websites/[websiteId]/page.tsx` | /admin/websites/:websiteId | `apps/web/src/app/(main)/admin/websites/[websiteId]/page.tsx` | pages.md#pages | 372 | no |
| page | `apps/umami/src/app/(main)/admin/websites/page.tsx` | /admin/websites | `apps/web/src/app/(main)/admin/websites/page.tsx` | pages.md#pages | 361 | no |
| page | `apps/umami/src/app/(main)/boards/[boardId]/design/page.tsx` | /boards/:boardId/design | `apps/web/src/app/(main)/boards/[boardId]/design/page.tsx` | pages.md#pages | 389 | no |
| page | `apps/umami/src/app/(main)/boards/[boardId]/edit/page.tsx` | /boards/:boardId/edit | `apps/web/src/app/(main)/boards/[boardId]/edit/page.tsx` | pages.md#pages | 367 | no |
| page | `apps/umami/src/app/(main)/boards/[boardId]/page.tsx` | /boards/:boardId | `apps/web/src/app/(main)/boards/[boardId]/page.tsx` | pages.md#pages | 390 | no |
| page | `apps/umami/src/app/(main)/boards/create/page.tsx` | /boards/create | `apps/web/src/app/(main)/boards/create/page.tsx` | pages.md#pages | 349 | no |
| page | `apps/umami/src/app/(main)/boards/page.tsx` | /boards | `apps/web/src/app/(main)/boards/page.tsx` | pages.md#pages | 368 | no |
| page | `apps/umami/src/app/(main)/console/[websiteId]/page.tsx` | /console/:websiteId | `apps/web/src/app/(main)/console/[websiteId]/page.tsx` | pages.md#pages | 353 | no |
| page | `apps/umami/src/app/(main)/dashboard/edit/page.tsx` | /dashboard/edit | `apps/web/src/app/(main)/dashboard/edit/page.tsx` | pages.md#pages | 390 | no |
| page | `apps/umami/src/app/(main)/dashboard/page.tsx` | /dashboard | `apps/web/src/app/(main)/dashboard/page.tsx` | pages.md#pages | 386 | no |
| page | `apps/umami/src/app/(main)/error.tsx` | / | `apps/web/src/app/(main)/error.tsx` | pages.md#pages | 349 | no |
| page | `apps/umami/src/app/(main)/links/[linkId]/edit/page.tsx` | /links/:linkId/edit | `apps/web/src/app/(main)/links/[linkId]/edit/page.tsx` | pages.md#pages | 363 | no |
| page | `apps/umami/src/app/(main)/links/[linkId]/page.tsx` | /links/:linkId | `apps/web/src/app/(main)/links/[linkId]/page.tsx` | pages.md#pages | 387 | no |
| page | `apps/umami/src/app/(main)/links/page.tsx` | /links | `apps/web/src/app/(main)/links/page.tsx` | pages.md#pages | 367 | no |
| page | `apps/umami/src/app/(main)/pixels/[pixelId]/edit/page.tsx` | /pixels/:pixelId/edit | `apps/web/src/app/(main)/pixels/[pixelId]/edit/page.tsx` | pages.md#pages | 363 | no |
| page | `apps/umami/src/app/(main)/pixels/[pixelId]/page.tsx` | /pixels/:pixelId | `apps/web/src/app/(main)/pixels/[pixelId]/page.tsx` | pages.md#pages | 387 | no |
| page | `apps/umami/src/app/(main)/pixels/page.tsx` | /pixels | `apps/web/src/app/(main)/pixels/page.tsx` | pages.md#pages | 366 | no |
| page | `apps/umami/src/app/(main)/settings/api-keys/page.tsx` | /settings/api-keys | `apps/web/src/app/(main)/settings/api-keys/page.tsx` | pages.md#pages | 360 | no |
| page | `apps/umami/src/app/(main)/settings/preferences/page.tsx` | /settings/preferences | `apps/web/src/app/(main)/settings/preferences/page.tsx` | pages.md#pages | 364 | no |
| page | `apps/umami/src/app/(main)/settings/profile/page.tsx` | /settings/profile | `apps/web/src/app/(main)/settings/profile/page.tsx` | pages.md#pages | 354 | no |
| page | `apps/umami/src/app/(main)/settings/security/page.tsx` | /settings/security | `apps/web/src/app/(main)/settings/security/page.tsx` | pages.md#pages | 363 | no |
| page | `apps/umami/src/app/(main)/settings/teams/[teamId]/page.tsx` | /settings/teams/:teamId | `apps/web/src/app/(main)/settings/teams/[teamId]/page.tsx` | pages.md#pages | 372 | no |
| page | `apps/umami/src/app/(main)/settings/teams/page.tsx` | /settings/teams | `apps/web/src/app/(main)/settings/teams/page.tsx` | pages.md#pages | 363 | no |
| page | `apps/umami/src/app/(main)/settings/websites/[websiteId]/page.tsx` | /settings/websites/:websiteId | `apps/web/src/app/(main)/settings/websites/[websiteId]/page.tsx` | pages.md#pages | 372 | no |
| page | `apps/umami/src/app/(main)/settings/websites/page.tsx` | /settings/websites | `apps/web/src/app/(main)/settings/websites/page.tsx` | pages.md#pages | 429 | no |
| page | `apps/umami/src/app/(main)/teams/page.tsx` | /teams | `apps/web/src/app/(main)/teams/page.tsx` | pages.md#pages | 364 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/page.tsx` | /websites/:websiteId/attribution | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/attribution/page.tsx` | pages.md#pages | 374 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/page.tsx` | /websites/:websiteId/breakdown | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/breakdown/page.tsx` | pages.md#pages | 374 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/page.tsx` | /websites/:websiteId/funnels | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/page.tsx` | pages.md#pages | 373 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/page.tsx` | /websites/:websiteId/goals | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/page.tsx` | pages.md#pages | 373 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/page.tsx` | /websites/:websiteId/heatmaps | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/heatmaps/page.tsx` | pages.md#pages | 440 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/page.tsx` | /websites/:websiteId/journeys | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/journeys/page.tsx` | pages.md#pages | 375 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/page.tsx` | /websites/:websiteId/performance | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/performance/page.tsx` | pages.md#pages | 376 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/page.tsx` | /websites/:websiteId/retention | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/retention/page.tsx` | pages.md#pages | 372 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/page.tsx` | /websites/:websiteId/revenue | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/page.tsx` | pages.md#pages | 400 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/page.tsx` | /websites/:websiteId/utm | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/utm/page.tsx` | pages.md#pages | 372 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/@modal/(.)replays/[sessionId]/page.tsx` | /websites/:websiteId/replays/:sessionId | `apps/web/src/app/(main)/websites/[websiteId]/@modal/(.)replays/[sessionId]/page.tsx` | pages.md#pages | 359 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/@modal/(.)sessions/[sessionId]/page.tsx` | /websites/:websiteId/sessions/:sessionId | `apps/web/src/app/(main)/websites/[websiteId]/@modal/(.)sessions/[sessionId]/page.tsx` | pages.md#pages | 373 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/cohorts/page.tsx` | /websites/:websiteId/cohorts | `apps/web/src/app/(main)/websites/[websiteId]/cohorts/page.tsx` | pages.md#pages | 381 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/compare/page.tsx` | /websites/:websiteId/compare | `apps/web/src/app/(main)/websites/[websiteId]/compare/page.tsx` | pages.md#pages | 372 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/errors/[issueId]/page.tsx` | /websites/:websiteId/errors/:issueId | `apps/web/src/app/(main)/websites/[websiteId]/errors/[issueId]/page.tsx` | pages.md#pages | 397 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/errors/page.tsx` | /websites/:websiteId/errors | `apps/web/src/app/(main)/websites/[websiteId]/errors/page.tsx` | pages.md#pages | 377 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/events/page.tsx` | /websites/:websiteId/events | `apps/web/src/app/(main)/websites/[websiteId]/events/page.tsx` | pages.md#pages | 405 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/page.tsx` | /websites/:websiteId/google-ads | `apps/web/src/app/(main)/websites/[websiteId]/google-ads/page.tsx` | pages.md#pages | 378 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/page.tsx` | /websites/:websiteId | `apps/web/src/app/(main)/websites/[websiteId]/page.tsx` | pages.md#pages | 390 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/page.tsx` | /websites/:websiteId/realtime | `apps/web/src/app/(main)/websites/[websiteId]/realtime/page.tsx` | pages.md#pages | 381 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/page.tsx` | /websites/:websiteId/replays/:replayId | `apps/web/src/app/(main)/websites/[websiteId]/replays/[replayId]/page.tsx` | pages.md#pages | 357 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/replays/page.tsx` | /websites/:websiteId/replays | `apps/web/src/app/(main)/websites/[websiteId]/replays/page.tsx` | pages.md#pages | 402 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/search-console/page.tsx` | /websites/:websiteId/search-console | `apps/web/src/app/(main)/websites/[websiteId]/search-console/page.tsx` | pages.md#pages | 375 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/segments/page.tsx` | /websites/:websiteId/segments | `apps/web/src/app/(main)/websites/[websiteId]/segments/page.tsx` | pages.md#pages | 380 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/[sessionId]/page.tsx` | /websites/:websiteId/sessions/:sessionId | `apps/web/src/app/(main)/websites/[websiteId]/sessions/[sessionId]/page.tsx` | pages.md#pages | 371 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/sessions/page.tsx` | /websites/:websiteId/sessions | `apps/web/src/app/(main)/websites/[websiteId]/sessions/page.tsx` | pages.md#pages | 407 | no |
| page | `apps/umami/src/app/(main)/websites/[websiteId]/settings/page.tsx` | /websites/:websiteId/settings | `apps/web/src/app/(main)/websites/[websiteId]/settings/page.tsx` | pages.md#pages | 373 | no |
| page | `apps/umami/src/app/(main)/websites/page.tsx` | /websites | `apps/web/src/app/(main)/websites/page.tsx` | pages.md#pages | 429 | no |
| page | `apps/umami/src/app/login/page.tsx` | /login | `apps/web/src/app/login/page.tsx` | pages.md#pages | 352 | no |
| page | `apps/umami/src/app/login/two-factor/page.tsx` | /login/two-factor | `apps/web/src/app/login/two-factor/page.tsx` | pages.md#pages | 354 | no |
| page | `apps/umami/src/app/logout/page.tsx` | /logout | `apps/web/src/app/logout/page.tsx` | pages.md#pages | 350 | no |
| page | `apps/umami/src/app/not-found.tsx` | / | `apps/web/src/app/not-found.tsx` | pages.md#pages | 349 | no |
| page | `apps/umami/src/app/page.tsx` | / | `apps/web/src/app/page.tsx` | pages.md#pages | 3 | no |
| page | `apps/umami/src/app/share/[slug]/[[...path]]/page.tsx` | /share/:slug/*path? | `apps/web/src/app/share/[slug]/[[...path]]/page.tsx` | pages.md#pages | 500 | no |
| page | `apps/umami/src/app/sso/page.tsx` | /sso | `apps/web/src/app/sso/page.tsx` | pages.md#pages | 4 | no |

Modules: the app modules an entry imports, transitively, which its migration copies. `apps/umami/src/app/share/[slug]/[[...path]]/page.tsx` pulls the most, 500: migrated first, it copies most of the app at once.

One command moves them all: `putnami next migrate src/app --to apps/web`, or `route` or `page` in place of the folder for the entries of that kind.

## Security headers

Putnami sends headers on every answer that Next.js did not: `Content-Security-Policy` with `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `Permissions-Policy`, `Strict-Transport-Security`, `Referrer-Policy`, `X-Content-Type-Options: nosniff`, `X-XSS-Protection: 0`. For an app others frame, or that had headers of its own, set them with `http().useSecurityHeaders({ … })` in `main.ts`: services.md#security-headers

## Requests Putnami refuses

The HTTP server applies two defaults Next.js did not have, set in `main.ts`: services.md#requests-putnami-refuses

- The origin guard refuses a `POST`, `PUT`, `PATCH` or `DELETE` a browser sends from another origin, such as that of a tracker or a widget on other sites: `http({ originGuard: { trustedOrigins: [ … ] } })`, or `false` for an API that reads no cookie.
- A request body over 1 MiB answers 413: `http({ maxBodySizeBytes })`, or `endpoint().maxBodySize(bytes)` on the one that takes uploads.

## Before the build

The app's `build` script runs `check:env`, `build:db`, `check:db`, `build:tracker`, `build:recorder`, `build:geo`, `build:openapi`, `build:packages` beside `next build`: run each before `putnami build`: services.md#steps-before-the-build

## Tests

The app's tests run with Vitest (`vitest run`). `putnami test` runs the runner the project's `test` script names: give `apps/web/package.json` the same script and move its config. A module's tests move with it: tooling.md#the-projects-own-tests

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
- `apps/umami/src/app/(main)/websites/[websiteId]/errors/[issueId]/ErrorIssuePage.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/(main)/websites/[websiteId]/errors/ErrorShared.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/(main)/websites/[websiteId]/errors/ErrorsPage.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/AdsConnectionSelect.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsChart.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsConversionsTable.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsPage.tsx`: reads process.env.cloudUrl when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load; reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next-intl: mapping.md#next-intl; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/google-ads/GoogleAdsTable.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplaysPage.tsx`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleChart.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsolePage.tsx`: reads process.env.cloudUrl when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load; reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next-intl: mapping.md#next-intl; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/search-console/SearchConsoleTable.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfileModal.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/ShareEditForm.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteReplaySettings.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteTrackingCode.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/login/LoginForm.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/login/LoginPage.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/login/two-factor/LoginTwoFactorPage.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/logout/LogoutPage.tsx`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/Providers.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/share/[slug]/[[...path]]/SharePage.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/share/ShareProvider.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/sso/SSOPage.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/common/Link.tsx`: reads process.env.cloudMode when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load; reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/link: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/common/TypeIcon.tsx`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/queries/useAdsConnectionsQuery.ts`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/queries/useGoogleAdsQuery.ts`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/queries/useSearchConsoleQuery.ts`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/queries/useTwoFactorVerifyMutation.ts`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/useCountryNames.ts`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/useLanguageNames.ts`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/useLocale.ts`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/hooks/useMessages.ts`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/components/hooks/useNavigation.ts`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/input/ExportButton.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/input/ProfileButton.tsx`: reads process.env.cloudMode, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/input/TeamsButton.tsx`: reads process.env.cloudMode, process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/input/UserButton.tsx`: reads process.env.cloudUrl, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path; imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/metrics/WorldMap.tsx`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/share/SharedSharesTable.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/components/share/SimpleShareEditForm.tsx`: reads process.env.cloudUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/lib/api-key.ts`: reads process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/lib/api-url.ts`: reads process.env.apiUrl, process.env.basePath, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/lib/clickhouse.ts`: reads process.env.CLICKHOUSE_URL when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/lib/constants.ts`: reads process.env.currentVersion when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load; reads process.env.currentVersion, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/lib/cors.ts`: reads process.env.CORS_MAX_AGE when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/lib/detect.ts`: reads process.env.CLOUD_MODE when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/lib/ip.ts`: reads process.env.CLOUD_MODE when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/lib/kafka.ts`: reads process.env.KAFKA_URL, process.env.KAFKA_BROKER when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/lib/prisma.ts`: reads process.env.DATABASE_URL, process.env.DATABASE_REPLICA_URL, process.env.LOG_QUERY when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/lib/redis.ts`: reads process.env.REDIS_URL when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/store/app.ts`: reads process.env.defaultLocale when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load; reads process.env.defaultLocale, which Next.js inlined: declare it under putnami.react.public: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/.well-known/vercel/flags/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(collect)/p/[slug]/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers; imports next/server: mapping.md#route-handlers
- `apps/umami/src/app/(collect)/q/[slug]/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers; imports next/server: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/[reportId]/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/attribution/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/breakdown/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/funnel/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/goal/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/heatmap/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/journey/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/performance/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/retention/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/revenue/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/reports/utm/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/(compat)/compat/api/websites/[websiteId]/reports/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
- `apps/umami/src/app/mcp/route.ts`: a route handler outside /api: src/routes/ holds it, which main.ts serves with api({ scanPath }) without prefix: mapping.md#route-handlers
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

No route, page or entry imports them. Once the routes and pages have moved, `putnami next migrate --rest` carries them, and names each file it leaves.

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
- `apps/umami/src/app/(collect)/q/[slug]/route.test.ts`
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
- `apps/umami/src/app/api/2fa/disable/route.test.ts`
- `apps/umami/src/app/api/2fa/setup/confirm/route.test.ts`
- `apps/umami/src/app/api/2fa/setup/initiate/route.test.ts`
- `apps/umami/src/app/api/2fa/status/route.test.ts`
- `apps/umami/src/app/api/2fa/verify/route.test.ts`
- `apps/umami/src/app/api/admin/users/[userId]/2fa/route.test.ts`
- `apps/umami/src/app/api/auth/login/route.test.ts`
- `apps/umami/src/app/api/auth/logout/route.test.ts`
- `apps/umami/src/app/api/auth/verify/route.test.ts`
- `apps/umami/src/app/api/boards/[boardId]/shares/route.test.ts`
- `apps/umami/src/app/api/links/[linkId]/route.test.ts`
- `apps/umami/src/app/api/links/[linkId]/shares/route.test.ts`
- `apps/umami/src/app/api/links/route.test.ts`
- `apps/umami/src/app/api/me/api-keys/[keyId]/route.test.ts`
- `apps/umami/src/app/api/me/api-keys/route.test.ts`
- `apps/umami/src/app/api/me/password/route.test.ts`
- `apps/umami/src/app/api/pixels/[pixelId]/shares/route.test.ts`
- `apps/umami/src/app/api/pixels/route.test.ts`
- `apps/umami/src/app/api/realtime/[websiteId]/route.test.ts`
- `apps/umami/src/app/api/record/route.test.ts`
- `apps/umami/src/app/api/send/request-schema.test.ts`
- `apps/umami/src/app/api/send/route.test.ts`
- `apps/umami/src/app/api/share/[slug]/route.test.ts`
- `apps/umami/src/app/api/share/id/[shareId]/route.test.ts`
- `apps/umami/src/app/api/share/route.test.ts`
- `apps/umami/src/app/api/teams/[teamId]/route.test.ts`
- `apps/umami/src/app/api/teams/[teamId]/users/[userId]/route.test.ts`
- `apps/umami/src/app/api/users/[userId]/route.test.ts`
- `apps/umami/src/app/api/websites/[websiteId]/annotations/route.test.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/fields/route.test.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/route.test.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/values/route.test.ts`
- `apps/umami/src/app/api/websites/[websiteId]/recorder/route.test.ts`
- `apps/umami/src/app/api/websites/[websiteId]/segments/[segmentId]/route.test.ts`
- `apps/umami/src/app/api/websites/[websiteId]/segments/route.test.ts`
- `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/activity/route.test.ts`
- `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/route.test.ts`
- `apps/umami/src/app/api/websites/route.test.ts`
- `apps/umami/src/app/login/two-factor/LoginTwoFactorPage.test.tsx`
- `apps/umami/src/app/mcp/route.test.ts`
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

### config: a config or build file: port its setting or drop it: tooling.md

- `apps/umami/app.json`
- `apps/umami/biome.json`
- `apps/umami/docker-compose.yml`
- `apps/umami/Dockerfile`
- `apps/umami/netlify.toml`
- `apps/umami/package.components.json`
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
- `apps/umami/src/app/api/2fa/disable/contract.generated.ts`
- `apps/umami/src/app/api/2fa/setup/cancel/contract.generated.ts`
- `apps/umami/src/app/api/2fa/setup/confirm/contract.generated.ts`
- `apps/umami/src/app/api/2fa/setup/initiate/contract.generated.ts`
- `apps/umami/src/app/api/2fa/status/contract.generated.ts`
- `apps/umami/src/app/api/2fa/verify/contract.generated.ts`
- `apps/umami/src/app/api/admin/2fa/global/contract.generated.ts`
- `apps/umami/src/app/api/admin/teams/[teamId]/2fa/contract.generated.ts`
- `apps/umami/src/app/api/admin/teams/contract.generated.ts`
- `apps/umami/src/app/api/admin/users/[userId]/2fa/contract.generated.ts`
- `apps/umami/src/app/api/admin/users/contract.generated.ts`
- `apps/umami/src/app/api/admin/websites/contract.generated.ts`
- `apps/umami/src/app/api/auth/login/contract.ts`
- `apps/umami/src/app/api/auth/logout/contract.generated.ts`
- `apps/umami/src/app/api/auth/sso/contract.generated.ts`
- `apps/umami/src/app/api/auth/subscription/contract.generated.ts`
- `apps/umami/src/app/api/auth/verify/contract.generated.ts`
- `apps/umami/src/app/api/batch/contract.generated.ts`
- `apps/umami/src/app/api/boards/[boardId]/clone/contract.generated.ts`
- `apps/umami/src/app/api/boards/[boardId]/contract.generated.ts`
- `apps/umami/src/app/api/boards/[boardId]/shares/contract.generated.ts`
- `apps/umami/src/app/api/boards/contract.generated.ts`
- `apps/umami/src/app/api/dashboard/contract.generated.ts`
- `apps/umami/src/app/api/heartbeat/contract.generated.ts`
- `apps/umami/src/app/api/links/[linkId]/contract.generated.ts`
- `apps/umami/src/app/api/links/[linkId]/shares/contract.generated.ts`
- `apps/umami/src/app/api/links/charts/contract.generated.ts`
- `apps/umami/src/app/api/links/contract.generated.ts`
- `apps/umami/src/app/api/me/api-keys/[keyId]/contract.generated.ts`
- `apps/umami/src/app/api/me/api-keys/contract.generated.ts`
- `apps/umami/src/app/api/me/contract.generated.ts`
- `apps/umami/src/app/api/me/password/contract.generated.ts`
- `apps/umami/src/app/api/me/teams/contract.generated.ts`
- `apps/umami/src/app/api/me/websites/contract.generated.ts`
- `apps/umami/src/app/api/pixels/[pixelId]/contract.generated.ts`
- `apps/umami/src/app/api/pixels/[pixelId]/shares/contract.generated.ts`
- `apps/umami/src/app/api/pixels/charts/contract.generated.ts`
- `apps/umami/src/app/api/pixels/contract.generated.ts`
- `apps/umami/src/app/api/realtime/[websiteId]/contract.generated.ts`
- `apps/umami/src/app/api/record/contract.generated.ts`
- `apps/umami/src/app/api/scripts/telemetry/contract.generated.ts`
- `apps/umami/src/app/api/send/contract.ts`
- `apps/umami/src/app/api/share/[slug]/contract.generated.ts`
- `apps/umami/src/app/api/share/contract.generated.ts`
- `apps/umami/src/app/api/share/id/[shareId]/contract.generated.ts`
- `apps/umami/src/app/api/teams/[teamId]/boards/contract.generated.ts`
- `apps/umami/src/app/api/teams/[teamId]/contract.generated.ts`
- `apps/umami/src/app/api/teams/[teamId]/links/contract.generated.ts`
- `apps/umami/src/app/api/teams/[teamId]/pixels/contract.generated.ts`
- `apps/umami/src/app/api/teams/[teamId]/users/[userId]/contract.generated.ts`
- `apps/umami/src/app/api/teams/[teamId]/users/contract.generated.ts`
- `apps/umami/src/app/api/teams/[teamId]/websites/contract.generated.ts`
- `apps/umami/src/app/api/teams/contract.generated.ts`
- `apps/umami/src/app/api/teams/join/contract.generated.ts`
- `apps/umami/src/app/api/users/[userId]/contract.generated.ts`
- `apps/umami/src/app/api/users/[userId]/teams/contract.generated.ts`
- `apps/umami/src/app/api/users/[userId]/websites/contract.generated.ts`
- `apps/umami/src/app/api/users/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/active/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/annotations/[annotationId]/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/annotations/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/attribution/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/breakdown/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/daterange/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/errors/[issueId]/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/errors/[issueId]/events/[eventId]/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/errors/[issueId]/events/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/errors/[issueId]/values/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/errors/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/errors/stats/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/errors/values/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/array-series/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/date-series/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/numeric-series/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/numeric-stats/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data-pivot/property-series/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/[eventId]/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/events/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/fields/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/properties/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/stats/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/event-data/values/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/events/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/events/series/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/events/stats/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/export/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/breakdown/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/chart/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/stats/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/funnels/[funnelId]/times/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/funnels/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/funnels/stats/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/breakdown/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/chart/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/stats/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/goals/[goalId]/summary/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/goals/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/goals/stats/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/heatmaps/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/journeys/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/metrics/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/metrics/expanded/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/pageviews/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/performance/chart/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/performance/metrics/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/performance/stats/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/recorder/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/replays/[replayId]/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/replays/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/replays/saved/[replayId]/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/replays/saved/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/reset/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/retention/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/revenue/chart/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/revenue/metrics/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/revenue/sessions/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/revenue/stats/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/segments/[segmentId]/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/segments/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/session-data-pivot/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/session-data/array-series/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/session-data/date-series/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/session-data/numeric-series/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/session-data/numeric-stats/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/session-data/properties/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/session-data/property-series/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/session-data/stats/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/session-data/values/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/activity/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/properties/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/sessions/[sessionId]/replays/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/sessions/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/sessions/stats/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/sessions/weekly/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/shares/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/stats/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/transfer/contract.generated.ts`
- `apps/umami/src/app/api/websites/[websiteId]/utm/metrics/contract.ts`
- `apps/umami/src/app/api/websites/[websiteId]/values/contract.generated.ts`
- `apps/umami/src/app/api/websites/charts/contract.generated.ts`
- `apps/umami/src/app/api/websites/contract.ts`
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
- `apps/umami/src/lib/errors/contracts.ts`
- `apps/umami/src/lib/match-configured-path.ts`
- `apps/umami/src/lib/react.ts`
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
- `apps/umami/src/recorder/index.js`
- `apps/umami/src/store/cache.ts`
- `apps/umami/src/store/dashboard.ts`
- `apps/umami/src/store/websites.ts`
- `apps/umami/src/tracker/error-utils.d.ts`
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
