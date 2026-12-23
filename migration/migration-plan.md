# Migration plan of apps/umami

Counterparts in apps/web.

## No counterpart

- the parallel route slot @modal: `apps/umami/src/app/(main)/websites/[websiteId]/@modal/default.tsx`
- default.tsx: `apps/umami/src/app/(main)/websites/[websiteId]/@modal/default.tsx`
- a route under a hidden directory, which the Putnami routers skip: serve it from main.ts by hand: `apps/umami/src/app/.well-known/vercel/flags/route.ts`

## next.config

- `basePath` of `apps/umami/next.config.ts`: dropped with the base path: services.md#nextconfig-keys
- `headers` of `apps/umami/next.config.ts`: a middleware that sets the headers on next()'s answer: services.md#nextconfig-keys
- `rewrites` of `apps/umami/next.config.ts`: a rewrite registered with http().rewrite() in main.ts: services.md#nextconfig-keys
- `redirects` of `apps/umami/next.config.ts`: a middleware that answers the redirect: services.md#nextconfig-keys

## Entries, in the order to port them

A route handler or a page moves: it leaves the Next.js app, with the files beside it that nothing left in the app imports. Every other entry is copied, since the routes left on Next.js still use it, and its Next.js copy is deleted in the Finish step. Ported: its counterpart exists, or `putnami next plan --ported` recorded it as ported by hand.

| Kind | File | URL | Putnami | Rule | Modules | Ported |
|---|---|---|---|---|---|---|
| shared | `apps/umami/src/app/(main)/admin/AdminLayout.tsx` |  | `apps/web/src/app/(main)/admin/AdminLayout.tsx` | mapping.md | 350 | yes |
| shared | `apps/umami/src/app/(main)/admin/AdminNav.tsx` |  | `apps/web/src/app/(main)/admin/AdminNav.tsx` | mapping.md | 350 | yes |
| shared | `apps/umami/src/app/(main)/admin/users/[userId]/UserProvider.tsx` |  | `apps/web/src/app/(main)/admin/users/[userId]/UserProvider.tsx` | mapping.md | 48 | yes |
| shared | `apps/umami/src/app/(main)/App.tsx` |  | `apps/web/src/app/(main)/App.tsx` | mapping.md | 375 | yes |
| shared | `apps/umami/src/app/(main)/boards/boardComponentRegistry.tsx` |  | `apps/web/src/app/(main)/boards/boardComponentRegistry.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/boards/BoardProvider.tsx` |  | `apps/web/src/app/(main)/boards/BoardProvider.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/boards/TextBlock.tsx` |  | `apps/web/src/app/(main)/boards/TextBlock.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/app/(main)/links/[linkId]/LinkMetricsBar.tsx` |  | `apps/web/src/app/(main)/links/[linkId]/LinkMetricsBar.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/links/LinkProvider.tsx` |  | `apps/web/src/app/(main)/links/LinkProvider.tsx` | mapping.md | 48 | yes |
| shared | `apps/umami/src/app/(main)/MobileNav.tsx` |  | `apps/web/src/app/(main)/MobileNav.tsx` | mapping.md | 356 | yes |
| shared | `apps/umami/src/app/(main)/pixels/[pixelId]/PixelMetricsBar.tsx` |  | `apps/web/src/app/(main)/pixels/[pixelId]/PixelMetricsBar.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/pixels/PixelProvider.tsx` |  | `apps/web/src/app/(main)/pixels/PixelProvider.tsx` | mapping.md | 48 | yes |
| shared | `apps/umami/src/app/(main)/settings/security/PasswordEditForm.tsx` |  | `apps/web/src/app/(main)/settings/security/PasswordEditForm.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/app/(main)/settings/SettingsLayout.tsx` |  | `apps/web/src/app/(main)/settings/SettingsLayout.tsx` | mapping.md | 350 | yes |
| shared | `apps/umami/src/app/(main)/settings/SettingsNav.tsx` |  | `apps/web/src/app/(main)/settings/SettingsNav.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/app/(main)/SideNav.tsx` |  | `apps/web/src/app/(main)/SideNav.tsx` | mapping.md | 357 | yes |
| shared | `apps/umami/src/app/(main)/teams/TeamProvider.tsx` |  | `apps/web/src/app/(main)/teams/TeamProvider.tsx` | mapping.md | 48 | yes |
| shared | `apps/umami/src/app/(main)/TopNav.tsx` |  | `apps/web/src/app/(main)/TopNav.tsx` | mapping.md | 354 | yes |
| shared | `apps/umami/src/app/(main)/UpdateNotice.tsx` |  | `apps/web/src/app/(main)/UpdateNotice.tsx` | mapping.md | 350 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/BoardFunnel.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/BoardFunnel.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/EventDataFilterRow.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/EventDataFilterRow.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/format.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/format.ts` | mapping.md | 2 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/Funnel.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/Funnel.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelBreakdown.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelBreakdown.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelEditForm.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelExpandedView.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelExpandedView.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelStepLabel.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelStepLabel.tsx` | mapping.md | 40 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/BoardGoal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/BoardGoal.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/Goal.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/Goal.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalBreakdown.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalBreakdown.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalEditForm.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalEditForm.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalExpandedView.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalExpandedView.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsBar.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsTable.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsBar.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsTable.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueMetricsTable.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/useBoardRevenueCurrency.ts` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/revenue/useBoardRevenueCurrency.ts` | mapping.md | 2 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/BoardUTM.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/(reports)/utm/BoardUTM.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/BoardEventProperties.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/BoardEventProperties.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/events/EventsMetricsBar.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeActiveUsers.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeActiveUsers.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeMetricsBar.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeHeader.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/realtime/RealtimeHeader.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteChart.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteHeader.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteHeader.tsx` | mapping.md | 351 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteLayout.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteLayout.tsx` | mapping.md | 353 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteMetricsBar.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteMetricsBar.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteNav.tsx` |  | `apps/web/src/app/(main)/websites/[websiteId]/WebsiteNav.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/app/(main)/websites/WebsiteProvider.tsx` |  | `apps/web/src/app/(main)/websites/WebsiteProvider.tsx` | mapping.md | 48 | yes |
| shared | `apps/umami/src/app/Providers.tsx` |  | `apps/web/src/app/Providers.tsx` | mapping.md | 350 | yes |
| shared | `apps/umami/src/app/share/ShareProvider.tsx` |  | `apps/web/src/app/share/ShareProvider.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/charts/BarChart.tsx` |  | `apps/web/src/components/charts/BarChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/charts/Chart.tsx` |  | `apps/web/src/components/charts/Chart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/charts/ChartAnnotationMarkers.tsx` |  | `apps/web/src/components/charts/ChartAnnotationMarkers.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/charts/ChartTooltip.tsx` |  | `apps/web/src/components/charts/ChartTooltip.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/charts/PieChart.tsx` |  | `apps/web/src/components/charts/PieChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/common/AnimatedDiv.tsx` |  | `apps/web/src/components/common/AnimatedDiv.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/common/ComboBox.tsx` |  | `apps/web/src/components/common/ComboBox.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/common/ControlledDialog.tsx` |  | `apps/web/src/components/common/ControlledDialog.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/common/Empty.tsx` |  | `apps/web/src/components/common/Empty.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/common/EmptyPlaceholder.tsx` |  | `apps/web/src/components/common/EmptyPlaceholder.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/common/ErrorBoundary.tsx` |  | `apps/web/src/components/common/ErrorBoundary.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/common/ErrorMessage.tsx` |  | `apps/web/src/components/common/ErrorMessage.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/common/Favicon.tsx` |  | `apps/web/src/components/common/Favicon.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/common/FilterLink.tsx` |  | `apps/web/src/components/common/FilterLink.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/common/IconLabel.tsx` |  | `apps/web/src/components/common/IconLabel.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/common/Link.tsx` |  | `apps/web/src/components/common/Link.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/common/LinkButton.tsx` |  | `apps/web/src/components/common/LinkButton.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/common/LoadingPanel.tsx` |  | `apps/web/src/components/common/LoadingPanel.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/common/NavMenu.tsx` |  | `apps/web/src/components/common/NavMenu.tsx` | mapping.md | 2 | yes |
| shared | `apps/umami/src/components/common/OtpInput.tsx` |  | `apps/web/src/components/common/OtpInput.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/common/OverlayScrollArea.tsx` |  | `apps/web/src/components/common/OverlayScrollArea.tsx` | mapping.md | 350 | yes |
| shared | `apps/umami/src/components/common/PageBody.tsx` |  | `apps/web/src/components/common/PageBody.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/common/PageHeader.tsx` |  | `apps/web/src/components/common/PageHeader.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/common/TypeIcon.tsx` |  | `apps/web/src/components/common/TypeIcon.tsx` | mapping.md | 1 | yes |
| shared | `apps/umami/src/components/hooks/context/useBoard.ts` |  | `apps/web/src/components/hooks/context/useBoard.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/context/useLink.ts` |  | `apps/web/src/components/hooks/context/useLink.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/context/usePixel.ts` |  | `apps/web/src/components/hooks/context/usePixel.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/context/useShare.ts` |  | `apps/web/src/components/hooks/context/useShare.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/context/useTeam.ts` |  | `apps/web/src/components/hooks/context/useTeam.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/context/useUser.ts` |  | `apps/web/src/components/hooks/context/useUser.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/context/useWebsite.ts` |  | `apps/web/src/components/hooks/context/useWebsite.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/index.ts` |  | `apps/web/src/components/hooks/index.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useActiveUsersQuery.ts` |  | `apps/web/src/components/hooks/queries/useActiveUsersQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useAdsConnectionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useAdsConnectionsQuery.ts` | mapping.md | 2 | yes |
| shared | `apps/umami/src/components/hooks/queries/useAnalyticsQuery.ts` |  | `apps/web/src/components/hooks/queries/useAnalyticsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useApiKeysQuery.ts` |  | `apps/web/src/components/hooks/queries/useApiKeysQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useAttributionQuery.ts` |  | `apps/web/src/components/hooks/queries/useAttributionQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useBoardQuery.ts` |  | `apps/web/src/components/hooks/queries/useBoardQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useBoardSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/useBoardSharesQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useBoardsQuery.ts` |  | `apps/web/src/components/hooks/queries/useBoardsQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useBreakdownQuery.ts` |  | `apps/web/src/components/hooks/queries/useBreakdownQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useDashboardQuery.ts` |  | `apps/web/src/components/hooks/queries/useDashboardQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useDateRangeQuery.ts` |  | `apps/web/src/components/hooks/queries/useDateRangeQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useDeleteQuery.ts` |  | `apps/web/src/components/hooks/queries/useDeleteQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useEventDataPivotQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventDataPivotQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useEventDataPropertiesQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventDataPropertiesQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useEventDataQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventDataQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useEventStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useEventStatsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useFunnelQuery.ts` |  | `apps/web/src/components/hooks/queries/useFunnelQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useGoalQuery.ts` |  | `apps/web/src/components/hooks/queries/useGoalQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useGoogleAdsQuery.ts` |  | `apps/web/src/components/hooks/queries/useGoogleAdsQuery.ts` | mapping.md | 3 | yes |
| shared | `apps/umami/src/components/hooks/queries/useHeatmapQuery.ts` |  | `apps/web/src/components/hooks/queries/useHeatmapQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useJourneyQuery.ts` |  | `apps/web/src/components/hooks/queries/useJourneyQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useLinkQuery.ts` |  | `apps/web/src/components/hooks/queries/useLinkQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useLinkSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/useLinkSharesQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useLinksQuery.ts` |  | `apps/web/src/components/hooks/queries/useLinksQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useLoginQuery.ts` |  | `apps/web/src/components/hooks/queries/useLoginQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePerformanceChartQuery.ts` |  | `apps/web/src/components/hooks/queries/usePerformanceChartQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePerformanceMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePerformanceMetricsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePerformanceStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePerformanceStatsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePixelQuery.ts` |  | `apps/web/src/components/hooks/queries/usePixelQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePixelSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePixelSharesQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePixelsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePixelsQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePropertyArraySeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyArraySeriesQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePropertyDateSeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyDateSeriesQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePropertyFieldsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyFieldsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePropertyNumericSeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyNumericSeriesQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePropertyNumericStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyNumericStatsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePropertySeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertySeriesQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/usePropertyValuesQuery.ts` |  | `apps/web/src/components/hooks/queries/usePropertyValuesQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useRealtimeQuery.ts` |  | `apps/web/src/components/hooks/queries/useRealtimeQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useReplayQuery.ts` |  | `apps/web/src/components/hooks/queries/useReplayQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useReplaySavedQuery.ts` |  | `apps/web/src/components/hooks/queries/useReplaySavedQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useReplaysQuery.ts` |  | `apps/web/src/components/hooks/queries/useReplaysQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useRetentionQuery.ts` |  | `apps/web/src/components/hooks/queries/useRetentionQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useRevenueChartQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueChartQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useRevenueMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueMetricsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useRevenueSessionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueSessionsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useRevenueStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useRevenueStatsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSavedDefinitionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useSavedDefinitionsQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSavedReplaysQuery.ts` |  | `apps/web/src/components/hooks/queries/useSavedReplaysQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSearchConsoleQuery.ts` |  | `apps/web/src/components/hooks/queries/useSearchConsoleQuery.ts` | mapping.md | 2 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSessionActivityQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionActivityQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataActivityStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataActivityStatsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataPivotQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataPivotQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataPropertiesQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataPropertiesQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSessionDataValuesQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionDataValuesQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useSessionReplaysQuery.ts` |  | `apps/web/src/components/hooks/queries/useSessionReplaysQuery.ts` | mapping.md | 54 | yes |
| shared | `apps/umami/src/components/hooks/queries/useShareTokenQuery.ts` |  | `apps/web/src/components/hooks/queries/useShareTokenQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useTeamMembersQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamMembersQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useTeamQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useTeamsQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamsQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useTeamWebsitesQuery.ts` |  | `apps/web/src/components/hooks/queries/useTeamWebsitesQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useTwoFactorStatusQuery.ts` |  | `apps/web/src/components/hooks/queries/useTwoFactorStatusQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useTwoFactorUserStatus.ts` |  | `apps/web/src/components/hooks/queries/useTwoFactorUserStatus.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useTwoFactorVerifyMutation.ts` |  | `apps/web/src/components/hooks/queries/useTwoFactorVerifyMutation.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useUpdateQuery.ts` |  | `apps/web/src/components/hooks/queries/useUpdateQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useUserQuery.ts` |  | `apps/web/src/components/hooks/queries/useUserQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useUsersQuery.ts` |  | `apps/web/src/components/hooks/queries/useUsersQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useUserTeamsQuery.ts` |  | `apps/web/src/components/hooks/queries/useUserTeamsQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useUserWebsitesQuery.ts` |  | `apps/web/src/components/hooks/queries/useUserWebsitesQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useUTMMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useUTMMetricsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteAnnotationsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteAnnotationsQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteCohortQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteCohortQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteCohortsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteCohortsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteEventsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteEventsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteEventsSeriesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteEventsSeriesQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteExpandedMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteExpandedMetricsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteListChartsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteListChartsQuery.ts` | mapping.md | 55 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteMetricsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteMetricsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsitePageviewsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsitePageviewsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSegmentQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSegmentQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSegmentsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSegmentsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSessionQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSessionQuery.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSessionsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSessionsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSessionStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSessionStatsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteSharesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteSharesQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsitesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsitesQuery.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteStatsQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteStatsQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWebsiteValuesQuery.ts` |  | `apps/web/src/components/hooks/queries/useWebsiteValuesQuery.ts` | mapping.md | 53 | yes |
| shared | `apps/umami/src/components/hooks/queries/useWeeklyTrafficQuery.ts` |  | `apps/web/src/components/hooks/queries/useWeeklyTrafficQuery.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/useApi.ts` |  | `apps/web/src/components/hooks/useApi.ts` | mapping.md | 45 | yes |
| shared | `apps/umami/src/components/hooks/useBarDrillDown.ts` |  | `apps/web/src/components/hooks/useBarDrillDown.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/components/hooks/useConfig.ts` |  | `apps/web/src/components/hooks/useConfig.ts` | mapping.md | 2 | yes |
| shared | `apps/umami/src/components/hooks/useCountryNames.ts` |  | `apps/web/src/components/hooks/useCountryNames.ts` | mapping.md | 3 | yes |
| shared | `apps/umami/src/components/hooks/useDateParameters.ts` |  | `apps/web/src/components/hooks/useDateParameters.ts` | mapping.md | 49 | yes |
| shared | `apps/umami/src/components/hooks/useDateRange.ts` |  | `apps/web/src/components/hooks/useDateRange.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/useDocumentClick.ts` |  | `apps/web/src/components/hooks/useDocumentClick.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/hooks/useEscapeKey.ts` |  | `apps/web/src/components/hooks/useEscapeKey.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/hooks/useFields.ts` |  | `apps/web/src/components/hooks/useFields.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/components/hooks/useFilterParameters.ts` |  | `apps/web/src/components/hooks/useFilterParameters.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/useFilters.ts` |  | `apps/web/src/components/hooks/useFilters.ts` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/hooks/useFlag.ts` |  | `apps/web/src/components/hooks/useFlag.ts` | mapping.md | 1 | yes |
| shared | `apps/umami/src/components/hooks/useForceUpdate.ts` |  | `apps/web/src/components/hooks/useForceUpdate.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/hooks/useFormat.ts` |  | `apps/web/src/components/hooks/useFormat.ts` | mapping.md | 53 | yes |
| shared | `apps/umami/src/components/hooks/useGlobalState.ts` |  | `apps/web/src/components/hooks/useGlobalState.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/hooks/useLanguageNames.ts` |  | `apps/web/src/components/hooks/useLanguageNames.ts` | mapping.md | 3 | yes |
| shared | `apps/umami/src/components/hooks/useLocale.ts` |  | `apps/web/src/components/hooks/useLocale.ts` | mapping.md | 45 | yes |
| shared | `apps/umami/src/components/hooks/useMessages.ts` |  | `apps/web/src/components/hooks/useMessages.ts` | mapping.md | 40 | yes |
| shared | `apps/umami/src/components/hooks/useMobile.ts` |  | `apps/web/src/components/hooks/useMobile.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/hooks/useModified.ts` |  | `apps/web/src/components/hooks/useModified.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/hooks/useNavigation.ts` |  | `apps/web/src/components/hooks/useNavigation.ts` | mapping.md | 1 | yes |
| shared | `apps/umami/src/components/hooks/useOperatorLabels.ts` |  | `apps/web/src/components/hooks/useOperatorLabels.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/components/hooks/usePagedQuery.ts` |  | `apps/web/src/components/hooks/usePagedQuery.ts` | mapping.md | 47 | yes |
| shared | `apps/umami/src/components/hooks/usePageParameters.ts` |  | `apps/web/src/components/hooks/usePageParameters.ts` | mapping.md | 2 | yes |
| shared | `apps/umami/src/components/hooks/useReducedMotion.ts` |  | `apps/web/src/components/hooks/useReducedMotion.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/hooks/useRegionNames.ts` |  | `apps/web/src/components/hooks/useRegionNames.ts` | mapping.md | 5 | yes |
| shared | `apps/umami/src/components/hooks/useSlug.ts` |  | `apps/web/src/components/hooks/useSlug.ts` | mapping.md | 4 | yes |
| shared | `apps/umami/src/components/hooks/useSticky.ts` |  | `apps/web/src/components/hooks/useSticky.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/hooks/useSubscription.ts` |  | `apps/web/src/components/hooks/useSubscription.ts` | mapping.md | 50 | yes |
| shared | `apps/umami/src/components/hooks/useTimezone.ts` |  | `apps/web/src/components/hooks/useTimezone.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/components/hooks/useWebsiteNavItems.tsx` |  | `apps/web/src/components/hooks/useWebsiteNavItems.tsx` | mapping.md | 86 | yes |
| shared | `apps/umami/src/components/icons.ts` |  | `apps/web/src/components/icons.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/input/ActionSelect.tsx` |  | `apps/web/src/components/input/ActionSelect.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/input/BoardSelect.tsx` |  | `apps/web/src/components/input/BoardSelect.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/input/DialogButton.tsx` |  | `apps/web/src/components/input/DialogButton.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/input/FilterButtons.tsx` |  | `apps/web/src/components/input/FilterButtons.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/input/LanguageMenu.tsx` |  | `apps/web/src/components/input/LanguageMenu.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/input/LinkSelect.tsx` |  | `apps/web/src/components/input/LinkSelect.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/input/LookupField.tsx` |  | `apps/web/src/components/input/LookupField.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/input/MobileMenuButton.tsx` |  | `apps/web/src/components/input/MobileMenuButton.tsx` | mapping.md | 1 | yes |
| shared | `apps/umami/src/components/input/PixelSelect.tsx` |  | `apps/web/src/components/input/PixelSelect.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/input/SavedDefinitionEditButton.tsx` |  | `apps/web/src/components/input/SavedDefinitionEditButton.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/input/TeamsButton.tsx` |  | `apps/web/src/components/input/TeamsButton.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/input/UserButton.tsx` |  | `apps/web/src/components/input/UserButton.tsx` | mapping.md | 350 | yes |
| shared | `apps/umami/src/components/input/WebsiteSelect.tsx` |  | `apps/web/src/components/input/WebsiteSelect.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/messages.ts` |  | `apps/web/src/components/messages.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/metrics/ActiveUsers.tsx` |  | `apps/web/src/components/metrics/ActiveUsers.tsx` | mapping.md | 349 | yes |
| shared | `apps/umami/src/components/metrics/ChangeLabel.tsx` |  | `apps/web/src/components/metrics/ChangeLabel.tsx` | mapping.md | 1 | yes |
| shared | `apps/umami/src/components/metrics/EventsChart.tsx` |  | `apps/web/src/components/metrics/EventsChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/metrics/Legend.tsx` |  | `apps/web/src/components/metrics/Legend.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/metrics/ListTable.tsx` |  | `apps/web/src/components/metrics/ListTable.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/metrics/MetricCard.tsx` |  | `apps/web/src/components/metrics/MetricCard.tsx` | mapping.md | 9 | yes |
| shared | `apps/umami/src/components/metrics/MetricLabel.tsx` |  | `apps/web/src/components/metrics/MetricLabel.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/metrics/MetricsBar.tsx` |  | `apps/web/src/components/metrics/MetricsBar.tsx` | mapping.md | 1 | yes |
| shared | `apps/umami/src/components/metrics/MetricsTable.tsx` |  | `apps/web/src/components/metrics/MetricsTable.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/metrics/PageviewsChart.tsx` |  | `apps/web/src/components/metrics/PageviewsChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/metrics/RealtimeChart.tsx` |  | `apps/web/src/components/metrics/RealtimeChart.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/metrics/WeeklyTraffic.tsx` |  | `apps/web/src/components/metrics/WeeklyTraffic.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/metrics/WorldMap.tsx` |  | `apps/web/src/components/metrics/WorldMap.tsx` | mapping.md | 348 | yes |
| shared | `apps/umami/src/components/modals/PasswordChangeRequiredModal.tsx` |  | `apps/web/src/components/modals/PasswordChangeRequiredModal.tsx` | mapping.md | 350 | yes |
| shared | `apps/umami/src/components/modals/TwoFactorSetupModal.tsx` |  | `apps/web/src/components/modals/TwoFactorSetupModal.tsx` | mapping.md | 353 | yes |
| shared | `apps/umami/src/components/modals/TwoFactorSuccessModal.tsx` |  | `apps/web/src/components/modals/TwoFactorSuccessModal.tsx` | mapping.md | 350 | yes |
| shared | `apps/umami/src/components/property-data/getPropertyTableData.ts` |  | `apps/web/src/components/property-data/getPropertyTableData.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/AddUser.tsx` |  | `apps/web/src/components/svg/AddUser.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/BarChart.tsx` |  | `apps/web/src/components/svg/BarChart.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Bars.tsx` |  | `apps/web/src/components/svg/Bars.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Bolt.tsx` |  | `apps/web/src/components/svg/Bolt.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Bookmark.tsx` |  | `apps/web/src/components/svg/Bookmark.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Change.tsx` |  | `apps/web/src/components/svg/Change.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Compare.tsx` |  | `apps/web/src/components/svg/Compare.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Dashboard.tsx` |  | `apps/web/src/components/svg/Dashboard.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Download.tsx` |  | `apps/web/src/components/svg/Download.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Expand.tsx` |  | `apps/web/src/components/svg/Expand.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Export.tsx` |  | `apps/web/src/components/svg/Export.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Flag.tsx` |  | `apps/web/src/components/svg/Flag.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Funnel.tsx` |  | `apps/web/src/components/svg/Funnel.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Gauge.tsx` |  | `apps/web/src/components/svg/Gauge.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Gear.tsx` |  | `apps/web/src/components/svg/Gear.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/index.ts` |  | `apps/web/src/components/svg/index.ts` | mapping.md | 38 | yes |
| shared | `apps/umami/src/components/svg/Lightbulb.tsx` |  | `apps/web/src/components/svg/Lightbulb.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Lightning.tsx` |  | `apps/web/src/components/svg/Lightning.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Location.tsx` |  | `apps/web/src/components/svg/Location.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Lock.tsx` |  | `apps/web/src/components/svg/Lock.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Logo.tsx` |  | `apps/web/src/components/svg/Logo.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/LogoWhite.tsx` |  | `apps/web/src/components/svg/LogoWhite.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Magnet.tsx` |  | `apps/web/src/components/svg/Magnet.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Money.tsx` |  | `apps/web/src/components/svg/Money.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Network.tsx` |  | `apps/web/src/components/svg/Network.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Nodes.tsx` |  | `apps/web/src/components/svg/Nodes.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Overview.tsx` |  | `apps/web/src/components/svg/Overview.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Path.tsx` |  | `apps/web/src/components/svg/Path.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Profile.tsx` |  | `apps/web/src/components/svg/Profile.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Pushpin.tsx` |  | `apps/web/src/components/svg/Pushpin.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Redo.tsx` |  | `apps/web/src/components/svg/Redo.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Reports.tsx` |  | `apps/web/src/components/svg/Reports.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Security.tsx` |  | `apps/web/src/components/svg/Security.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Speaker.tsx` |  | `apps/web/src/components/svg/Speaker.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Switch.tsx` |  | `apps/web/src/components/svg/Switch.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Tag.tsx` |  | `apps/web/src/components/svg/Tag.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Target.tsx` |  | `apps/web/src/components/svg/Target.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Visitor.tsx` |  | `apps/web/src/components/svg/Visitor.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/components/svg/Website.tsx` |  | `apps/web/src/components/svg/Website.tsx` | mapping.md | 0 | yes |
| shared | `apps/umami/src/generated/prisma/client.ts` |  | `apps/web/src/generated/prisma/client.ts` | mapping.md | 34 | yes |
| shared | `apps/umami/src/generated/prisma/commonInputTypes.ts` |  | `apps/web/src/generated/prisma/commonInputTypes.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/enums.ts` |  | `apps/web/src/generated/prisma/enums.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/generated/prisma/internal/class.ts` |  | `apps/web/src/generated/prisma/internal/class.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/internal/prismaNamespace.ts` |  | `apps/web/src/generated/prisma/internal/prismaNamespace.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models.ts` |  | `apps/web/src/generated/prisma/models.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Annotation.ts` |  | `apps/web/src/generated/prisma/models/Annotation.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/ApiKey.ts` |  | `apps/web/src/generated/prisma/models/ApiKey.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/AppSetting.ts` |  | `apps/web/src/generated/prisma/models/AppSetting.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Board.ts` |  | `apps/web/src/generated/prisma/models/Board.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/ErrorEvent.ts` |  | `apps/web/src/generated/prisma/models/ErrorEvent.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/ErrorIssue.ts` |  | `apps/web/src/generated/prisma/models/ErrorIssue.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/ErrorRateLimit.ts` |  | `apps/web/src/generated/prisma/models/ErrorRateLimit.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/EventData.ts` |  | `apps/web/src/generated/prisma/models/EventData.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/HeatmapEvent.ts` |  | `apps/web/src/generated/prisma/models/HeatmapEvent.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Link.ts` |  | `apps/web/src/generated/prisma/models/Link.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Pixel.ts` |  | `apps/web/src/generated/prisma/models/Pixel.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Report.ts` |  | `apps/web/src/generated/prisma/models/Report.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Revenue.ts` |  | `apps/web/src/generated/prisma/models/Revenue.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Segment.ts` |  | `apps/web/src/generated/prisma/models/Segment.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Session.ts` |  | `apps/web/src/generated/prisma/models/Session.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/SessionData.ts` |  | `apps/web/src/generated/prisma/models/SessionData.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/SessionLink.ts` |  | `apps/web/src/generated/prisma/models/SessionLink.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/SessionReplay.ts` |  | `apps/web/src/generated/prisma/models/SessionReplay.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/SessionReplaySaved.ts` |  | `apps/web/src/generated/prisma/models/SessionReplaySaved.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Share.ts` |  | `apps/web/src/generated/prisma/models/Share.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Team.ts` |  | `apps/web/src/generated/prisma/models/Team.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/TeamUser.ts` |  | `apps/web/src/generated/prisma/models/TeamUser.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorAuth.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorAuth.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorBackupCode.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorBackupCode.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorOtpUsed.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorOtpUsed.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/TwoFactorRateLimit.ts` |  | `apps/web/src/generated/prisma/models/TwoFactorRateLimit.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/User.ts` |  | `apps/web/src/generated/prisma/models/User.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/Website.ts` |  | `apps/web/src/generated/prisma/models/Website.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/generated/prisma/models/WebsiteEvent.ts` |  | `apps/web/src/generated/prisma/models/WebsiteEvent.ts` | mapping.md | 33 | yes |
| shared | `apps/umami/src/lib/analytics-query.ts` |  | `apps/web/src/lib/analytics-query.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/annotations.ts` |  | `apps/web/src/lib/annotations.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/api-url.ts` |  | `apps/web/src/lib/api-url.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/app-secret.ts` |  | `apps/web/src/lib/app-secret.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/boardComponentCompatibility.ts` |  | `apps/web/src/lib/boardComponentCompatibility.ts` | mapping.md | 40 | yes |
| shared | `apps/umami/src/lib/boards.ts` |  | `apps/web/src/lib/boards.ts` | mapping.md | 40 | yes |
| shared | `apps/umami/src/lib/charts.ts` |  | `apps/web/src/lib/charts.ts` | mapping.md | 40 | yes |
| shared | `apps/umami/src/lib/clickhouse.ts` |  | `apps/web/src/lib/clickhouse.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/lib/client.ts` |  | `apps/web/src/lib/client.ts` | mapping.md | 2 | yes |
| shared | `apps/umami/src/lib/colors.ts` |  | `apps/web/src/lib/colors.ts` | mapping.md | 1 | yes |
| shared | `apps/umami/src/lib/config.ts` |  | `apps/web/src/lib/config.ts` | mapping.md | 1 | yes |
| shared | `apps/umami/src/lib/constants.ts` |  | `apps/web/src/lib/constants.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/crypto.ts` |  | `apps/web/src/lib/crypto.ts` | mapping.md | 1 | yes |
| shared | `apps/umami/src/lib/csp.ts` |  | `apps/web/src/lib/csp.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/date.ts` |  | `apps/web/src/lib/date.ts` | mapping.md | 38 | yes |
| shared | `apps/umami/src/lib/db.ts` |  | `apps/web/src/lib/db.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/fetch.ts` |  | `apps/web/src/lib/fetch.ts` | mapping.md | 1 | yes |
| shared | `apps/umami/src/lib/filters.ts` |  | `apps/web/src/lib/filters.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/flags.ts` |  | `apps/web/src/lib/flags.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/format.ts` |  | `apps/web/src/lib/format.ts` | mapping.md | 1 | yes |
| shared | `apps/umami/src/lib/generate.ts` |  | `apps/web/src/lib/generate.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/get-base-url.ts` |  | `apps/web/src/lib/get-base-url.ts` | mapping.md | 1 | yes |
| shared | `apps/umami/src/lib/lang.ts` |  | `apps/web/src/lib/lang.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/params.ts` |  | `apps/web/src/lib/params.ts` | mapping.md | 39 | yes |
| shared | `apps/umami/src/lib/prisma.ts` |  | `apps/web/src/lib/prisma.ts` | mapping.md | 40 | yes |
| shared | `apps/umami/src/lib/redis.ts` |  | `apps/web/src/lib/redis.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/search.ts` |  | `apps/web/src/lib/search.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/sort.ts` |  | `apps/web/src/lib/sort.ts` | mapping.md | 39 | yes |
| shared | `apps/umami/src/lib/storage.ts` |  | `apps/web/src/lib/storage.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/subscription.ts` |  | `apps/web/src/lib/subscription.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/lib/types.ts` |  | `apps/web/src/lib/types.ts` | mapping.md | 38 | yes |
| shared | `apps/umami/src/lib/url.ts` |  | `apps/web/src/lib/url.ts` | mapping.md | 0 | yes |
| shared | `apps/umami/src/queries/prisma/annotation.ts` |  | `apps/web/src/queries/prisma/annotation.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/queries/prisma/apiKey.ts` |  | `apps/web/src/queries/prisma/apiKey.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/queries/prisma/board.ts` |  | `apps/web/src/queries/prisma/board.ts` | mapping.md | 44 | yes |
| shared | `apps/umami/src/queries/prisma/index.ts` |  | `apps/web/src/queries/prisma/index.ts` | mapping.md | 62 | yes |
| shared | `apps/umami/src/queries/prisma/link.ts` |  | `apps/web/src/queries/prisma/link.ts` | mapping.md | 43 | yes |
| shared | `apps/umami/src/queries/prisma/pixel.ts` |  | `apps/web/src/queries/prisma/pixel.ts` | mapping.md | 43 | yes |
| shared | `apps/umami/src/queries/prisma/report.ts` |  | `apps/web/src/queries/prisma/report.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/queries/prisma/segment.ts` |  | `apps/web/src/queries/prisma/segment.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/queries/prisma/session.ts` |  | `apps/web/src/queries/prisma/session.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/queries/prisma/sessionReplay.ts` |  | `apps/web/src/queries/prisma/sessionReplay.ts` | mapping.md | 43 | yes |
| shared | `apps/umami/src/queries/prisma/share.ts` |  | `apps/web/src/queries/prisma/share.ts` | mapping.md | 41 | yes |
| shared | `apps/umami/src/queries/prisma/team.ts` |  | `apps/web/src/queries/prisma/team.ts` | mapping.md | 48 | yes |
| shared | `apps/umami/src/queries/prisma/teamUser.ts` |  | `apps/web/src/queries/prisma/teamUser.ts` | mapping.md | 43 | yes |
| shared | `apps/umami/src/queries/prisma/user.ts` |  | `apps/web/src/queries/prisma/user.ts` | mapping.md | 44 | yes |
| shared | `apps/umami/src/queries/prisma/website.ts` |  | `apps/web/src/queries/prisma/website.ts` | mapping.md | 45 | yes |
| shared | `apps/umami/src/queries/sql/attribution/getAttribution.ts` |  | `apps/web/src/queries/sql/attribution/getAttribution.ts` | mapping.md | 43 | yes |
| shared | `apps/umami/src/queries/sql/breakdown/getBreakdown.ts` |  | `apps/web/src/queries/sql/breakdown/getBreakdown.ts` | mapping.md | 43 | yes |
| shared | `apps/umami/src/queries/sql/funnels/getFunnel.ts` |  | `apps/web/src/queries/sql/funnels/getFunnel.ts` | mapping.md | 44 | yes |
| shared | `apps/umami/src/queries/sql/getWebsiteListCharts.ts` |  | `apps/web/src/queries/sql/getWebsiteListCharts.ts` | mapping.md | 43 | yes |
| shared | `apps/umami/src/queries/sql/goals/getGoal.ts` |  | `apps/web/src/queries/sql/goals/getGoal.ts` | mapping.md | 44 | yes |
| shared | `apps/umami/src/queries/sql/heatmap/getHeatmap.ts` |  | `apps/web/src/queries/sql/heatmap/getHeatmap.ts` | mapping.md | 65 | yes |
| shared | `apps/umami/src/queries/sql/journeys/getJourney.ts` |  | `apps/web/src/queries/sql/journeys/getJourney.ts` | mapping.md | 43 | yes |
| shared | `apps/umami/src/queries/sql/performance/getPerformance.ts` |  | `apps/web/src/queries/sql/performance/getPerformance.ts` | mapping.md | 45 | yes |
| shared | `apps/umami/src/queries/sql/performance/getPerformanceChart.ts` |  | `apps/web/src/queries/sql/performance/getPerformanceChart.ts` | mapping.md | 45 | yes |
| shared | `apps/umami/src/queries/sql/performance/getPerformanceMetrics.ts` |  | `apps/web/src/queries/sql/performance/getPerformanceMetrics.ts` | mapping.md | 46 | yes |
| shared | `apps/umami/src/queries/sql/performance/getPerformanceStats.ts` |  | `apps/web/src/queries/sql/performance/getPerformanceStats.ts` | mapping.md | 45 | yes |
| shared | `apps/umami/src/queries/sql/retention/getRetention.ts` |  | `apps/web/src/queries/sql/retention/getRetention.ts` | mapping.md | 43 | yes |
| shared | `apps/umami/src/store/app.ts` |  | `apps/web/src/store/app.ts` | mapping.md | 40 | yes |
| shared | `apps/umami/src/store/version.ts` |  | `apps/web/src/store/version.ts` | mapping.md | 2 | yes |
| route | `apps/umami/src/app/.well-known/vercel/flags/route.ts` | /.well-known/vercel/flags (GET) | `apps/web/src/routes/.well-known/vercel/flags/route.ts` | mapping.md#route-handlers | 1 | no |
| layout | `apps/umami/src/app/(main)/admin/layout.tsx` | /admin | `apps/web/src/app/(main)/admin/layout.tsx` | pages.md#layouts | 351 | yes |
| layout | `apps/umami/src/app/(main)/layout.tsx` | / | `apps/web/src/app/(main)/layout.tsx` | pages.md#layouts | 376 | yes |
| layout | `apps/umami/src/app/(main)/settings/layout.tsx` | /settings | `apps/web/src/app/(main)/settings/layout.tsx` | pages.md#layouts | 351 | yes |
| layout | `apps/umami/src/app/(main)/websites/[websiteId]/layout.tsx` | /websites/:websiteId | `apps/web/src/app/(main)/websites/[websiteId]/layout.tsx` | pages.md#layouts | 354 | yes |
| layout | `apps/umami/src/app/layout.tsx` | / | `apps/web/src/app/layout.tsx` | pages.md#layouts | 353 | yes |
| layout | `apps/umami/src/app/share/[slug]/layout.tsx` | /share/:slug | `apps/web/src/app/share/[slug]/layout.tsx` | pages.md#layouts | 349 | yes |

Modules: the app modules an entry imports, transitively, which its migration copies. `apps/umami/src/app/.well-known/vercel/flags/route.ts` pulls the most, 1: migrated first, it copies most of the app at once.

## Security headers

Putnami sends headers on every answer that Next.js did not: `Content-Security-Policy` with `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `Permissions-Policy`, `Strict-Transport-Security`, `Referrer-Policy`, `X-Content-Type-Options: nosniff`, `X-XSS-Protection: 0`. For an app others frame, or that had headers of its own, set them with `http().useSecurityHeaders({ … })` in `main.ts`: services.md#security-headers

## Before the build

The app's `build` script runs `check:env`, `build:db`, `check:db`, `build:tracker`, `build:recorder`, `build:geo`, `build:openapi`, `build:packages` beside `next build`: run each before `putnami build`: services.md#steps-before-the-build

## Tests

The app's tests run with Vitest (`vitest run`). `putnami test` runs the runner the project's `test` script names: give `apps/web/package.json` the same script and move its config. A module's tests move with it: tooling.md#the-projects-own-tests

## Guided steps

- `apps/umami/src/app/(main)/admin/AdminLayout.tsx`: reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/App.tsx`: imports next/script: mapping.md#nextnavigation-nextlink-and-friends; reads process.env in client code: mapping.md#client-processenv-and-base-path
- `apps/umami/src/app/(main)/UpdateNotice.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/app/Providers.tsx`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/app/share/ShareProvider.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/common/Link.tsx`: reads process.env.cloudMode when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load; imports next/link: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/hooks/useMessages.ts`: imports next-intl: mapping.md#next-intl
- `apps/umami/src/components/hooks/useNavigation.ts`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/components/input/UserButton.tsx`: imports next/navigation: mapping.md#nextnavigation-nextlink-and-friends
- `apps/umami/src/lib/clickhouse.ts`: reads process.env.CLICKHOUSE_URL when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/lib/constants.ts`: reads process.env.currentVersion when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/lib/prisma.ts`: reads process.env.DATABASE_URL, process.env.DATABASE_REPLICA_URL, process.env.LOG_QUERY when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/lib/redis.ts`: reads process.env.REDIS_URL when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/store/app.ts`: reads process.env.defaultLocale when it loads: the build loads the route modules, so read it on first use, behind a function or a getter: services.md#runtime-reads-at-load
- `apps/umami/src/app/(main)/admin/layout.tsx`: a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/layout.tsx`: a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/settings/layout.tsx`: a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/(main)/websites/[websiteId]/layout.tsx`: a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports metadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/layout.tsx`: imports next/font/google: services.md; imports next/headers: pages.md; imports next/server: mapping.md#route-handlers; a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts; exports generateMetadata: render <Title> and <Meta> of @putnami/web: pages.md#layouts
- `apps/umami/src/app/share/[slug]/layout.tsx`: a layout: wrap its default export in layout().render() with <Outlet /> in place of children, its server reads in layout.loader.ts: pages.md#layouts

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
- `apps/umami/src/app/(main)/boards/boardComponentRegistry.test.ts`
- `apps/umami/src/app/(main)/boards/eventPropertyConfig.test.ts`
- `apps/umami/src/app/(main)/MobileNav.test.tsx`
- `apps/umami/src/app/(main)/settings/security/PasswordEditForm.test.tsx`
- `apps/umami/src/app/(main)/TopNav.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/format.test.ts`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelExpandedView.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalExpandedView.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationsModal.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentEditForm.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfile.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/SharesTable.test.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteChart.test.tsx`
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
- `apps/umami/src/app/(main)/boards/[boardId]/BoardComponentRenderer.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardComponentSelect.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/boardConstants.ts`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardControls.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardEditBody.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardEditColumn.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardEditHeader.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardEditPage.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardEditRow.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardShareCreateForm.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardShareDialog.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardSharesTable.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardViewBody.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardViewColumn.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardViewHeader.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardViewPage.tsx`
- `apps/umami/src/app/(main)/boards/[boardId]/BoardViewRow.tsx`
- `apps/umami/src/app/(main)/boards/BoardCloneButton.tsx`
- `apps/umami/src/app/(main)/boards/BoardCloneForm.tsx`
- `apps/umami/src/app/(main)/boards/BoardEditForm.tsx`
- `apps/umami/src/app/(main)/boards/BoardEntityBadge.tsx`
- `apps/umami/src/app/(main)/boards/BoardEventPropertyField.tsx`
- `apps/umami/src/app/(main)/boards/eventPropertyConfig.ts`
- `apps/umami/src/app/(main)/boards/useBoardEntityAvailability.ts`
- `apps/umami/src/app/(main)/boards/useBoardEntityBadgeProps.ts`
- `apps/umami/src/app/(main)/dashboard/DashboardEditHeader.tsx`
- `apps/umami/src/app/(main)/dashboard/DashboardEditPage.tsx`
- `apps/umami/src/app/(main)/dashboard/DashboardProvider.tsx`
- `apps/umami/src/app/(main)/links/[linkId]/LinkControls.tsx`
- `apps/umami/src/app/(main)/links/[linkId]/LinkHeader.tsx`
- `apps/umami/src/app/(main)/links/[linkId]/LinkPage.tsx`
- `apps/umami/src/app/(main)/links/[linkId]/LinkPanels.tsx`
- `apps/umami/src/app/(main)/links/[linkId]/LinkShareForm.tsx`
- `apps/umami/src/app/(main)/links/LinkEditForm.tsx`
- `apps/umami/src/app/(main)/pixels/[pixelId]/PixelControls.tsx`
- `apps/umami/src/app/(main)/pixels/[pixelId]/PixelHeader.tsx`
- `apps/umami/src/app/(main)/pixels/[pixelId]/PixelPage.tsx`
- `apps/umami/src/app/(main)/pixels/[pixelId]/PixelPanels.tsx`
- `apps/umami/src/app/(main)/pixels/[pixelId]/PixelShareForm.tsx`
- `apps/umami/src/app/(main)/pixels/PixelEditForm.tsx`
- `apps/umami/src/app/(main)/settings/preferences/DateRangeSetting.tsx`
- `apps/umami/src/app/(main)/settings/preferences/LanguageSetting.tsx`
- `apps/umami/src/app/(main)/settings/preferences/PreferenceSettings.tsx`
- `apps/umami/src/app/(main)/settings/preferences/PreferencesPage.tsx`
- `apps/umami/src/app/(main)/settings/preferences/ThemeSetting.tsx`
- `apps/umami/src/app/(main)/settings/preferences/TimeFormatSetting.tsx`
- `apps/umami/src/app/(main)/settings/preferences/TimezoneSetting.tsx`
- `apps/umami/src/app/(main)/settings/preferences/VersionSetting.tsx`
- `apps/umami/src/app/(main)/settings/websites/[websiteId]/WebsiteSettingsPage.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamDeleteForm.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamEditForm.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamManage.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamMemberEditButton.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamMemberEditForm.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamMemberRemoveButton.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamMembersDataTable.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamMembersTable.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamSettings.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamTwoFactorSettings.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamWebsiteRemoveButton.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamWebsitesDataTable.tsx`
- `apps/umami/src/app/(main)/teams/[teamId]/TeamWebsitesTable.tsx`
- `apps/umami/src/app/(main)/teams/TeamAddForm.tsx`
- `apps/umami/src/app/(main)/teams/TeamJoinForm.tsx`
- `apps/umami/src/app/(main)/teams/TeamLeaveButton.tsx`
- `apps/umami/src/app/(main)/teams/TeamLeaveForm.tsx`
- `apps/umami/src/app/(main)/teams/TeamMemberAddForm.tsx`
- `apps/umami/src/app/(main)/teams/TeamsAddButton.tsx`
- `apps/umami/src/app/(main)/teams/TeamsDataTable.tsx`
- `apps/umami/src/app/(main)/teams/TeamsHeader.tsx`
- `apps/umami/src/app/(main)/teams/TeamsJoinButton.tsx`
- `apps/umami/src/app/(main)/teams/TeamsMemberAddButton.tsx`
- `apps/umami/src/app/(main)/teams/TeamsTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/Attribution.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/attribution/AttributionPage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/Breakdown.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/BreakdownPage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/breakdown/FieldSelectForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelAddButton.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/funnels/FunnelsPage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalAddButton.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/goals/GoalsPage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/Journey.module.css`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/Journey.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/journeys/JourneysPage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/Performance.module.css`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/Performance.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/performance/PerformancePage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/Retention.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/retention/RetentionPage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/Revenue.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenuePage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/revenue/RevenueSessionsDataTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/UTM.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/(reports)/utm/UTMPage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationDeleteButton.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationEditForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationsButton.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/annotations/AnnotationsModal.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/compare/ComparePage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/compare/CompareTables.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/errors/ErrorShared.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/event-data/EventDataPivotTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/events/EventProperties.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsDataTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsPage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/events/EventsTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/ExpandedViewModal.module.css`
- `apps/umami/src/app/(main)/websites/[websiteId]/ExpandedViewModal.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeCountries.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeLog.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimePage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimePaths.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/realtime/RealtimeReferrers.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayback.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplayPlayer.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/replays/[replayId]/ReplaySaveForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplayModal.module.css`
- `apps/umami/src/app/(main)/websites/[websiteId]/replays/ReplayModal.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/segments/SegmentEditForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/session-data/SessionDataPivotTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/session-data/SessionPropertyChart.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionActivity.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionData.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionDeleteButton.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionInfo.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionModal.module.css`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionModal.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfile.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProfileModal.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionProperties.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysDataTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionReplaysTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsDataTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsPage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionsTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/sessions/SessionStats.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/constants.ts`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/ShareDeleteButton.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/ShareEditForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/SharesTable.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteData.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteDeleteForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteEditForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteReplaySettings.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteResetForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteSettings.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteSettingsHeader.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteShareForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteTrackingCode.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/settings/WebsiteTransferForm.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteControls.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteExpandedMenu.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/WebsiteExpandedView.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/WebsitePage.tsx`
- `apps/umami/src/app/(main)/websites/[websiteId]/WebsitePanels.tsx`
- `apps/umami/src/app/(main)/websites/WebsiteAddButton.tsx`
- `apps/umami/src/app/(main)/websites/WebsiteAddForm.tsx`
- `apps/umami/src/app/(main)/websites/WebsitesDataTable.tsx`
- `apps/umami/src/app/(main)/websites/WebsitesHeader.tsx`
- `apps/umami/src/app/(main)/websites/WebsiteSparkline.tsx`
- `apps/umami/src/app/(main)/websites/WebsitesTable.tsx`
- `apps/umami/src/app/api/websites/[websiteId]/analytics-schema.ts`
- `apps/umami/src/app/api/websites/request-schema.ts`
- `apps/umami/src/app/api/websites/response-schema.ts`
- `apps/umami/src/app/login/LoginForm.tsx`
- `apps/umami/src/app/login/LoginPage.tsx`
- `apps/umami/src/components/charts/BubbleChart.tsx`
- `apps/umami/src/components/charts/DistributionBarChart.tsx`
- `apps/umami/src/components/common/ActionForm.tsx`
- `apps/umami/src/components/common/Avatar.tsx`
- `apps/umami/src/components/common/Badge.module.css`
- `apps/umami/src/components/common/Badge.tsx`
- `apps/umami/src/components/common/ConfirmationForm.tsx`
- `apps/umami/src/components/common/CopyButton.tsx`
- `apps/umami/src/components/common/DataGrid.tsx`
- `apps/umami/src/components/common/DateDisplay.tsx`
- `apps/umami/src/components/common/DateDistance.tsx`
- `apps/umami/src/components/common/ExternalLink.tsx`
- `apps/umami/src/components/common/FilterRecord.tsx`
- `apps/umami/src/components/common/GridRow.tsx`
- `apps/umami/src/components/common/MultiSelect.tsx`
- `apps/umami/src/components/common/Pager.tsx`
- `apps/umami/src/components/common/Panel.tsx`
- `apps/umami/src/components/common/SectionHeader.tsx`
- `apps/umami/src/components/common/SortableLabel.tsx`
- `apps/umami/src/components/common/TypeConfirmationForm.tsx`
- `apps/umami/src/components/input/BounceFilter.tsx`
- `apps/umami/src/components/input/CurrencySelect.tsx`
- `apps/umami/src/components/input/DateFilter.tsx`
- `apps/umami/src/components/input/DownloadButton.tsx`
- `apps/umami/src/components/input/ExportButton.tsx`
- `apps/umami/src/components/input/FieldFilters.tsx`
- `apps/umami/src/components/input/FilterBar.tsx`
- `apps/umami/src/components/input/FilterEditForm.tsx`
- `apps/umami/src/components/input/LanguageButton.tsx`
- `apps/umami/src/components/input/MenuButton.tsx`
- `apps/umami/src/components/input/MonthFilter.tsx`
- `apps/umami/src/components/input/MonthSelect.tsx`
- `apps/umami/src/components/input/PanelButton.tsx`
- `apps/umami/src/components/input/PreferencesButton.tsx`
- `apps/umami/src/components/input/ProfileButton.tsx`
- `apps/umami/src/components/input/RefreshButton.tsx`
- `apps/umami/src/components/input/SegmentFilters.tsx`
- `apps/umami/src/components/input/SegmentSaveButton.tsx`
- `apps/umami/src/components/input/SettingsButton.tsx`
- `apps/umami/src/components/input/ThemeModeSelector.tsx`
- `apps/umami/src/components/input/UnitFilter.tsx`
- `apps/umami/src/components/input/UserSelect.tsx`
- `apps/umami/src/components/input/WebsiteDateFilter.tsx`
- `apps/umami/src/components/input/WebsiteFilterButton.module.css`
- `apps/umami/src/components/input/WebsiteFilterButton.tsx`
- `apps/umami/src/components/input/WebsiteValueComboBox.tsx`
- `apps/umami/src/components/metrics/DatePickerForm.tsx`
- `apps/umami/src/components/metrics/EventData.tsx`
- `apps/umami/src/components/metrics/MetricsExpandedTable.tsx`
- `apps/umami/src/components/modals/TwoFactorDisableModal.tsx`
- `apps/umami/src/components/property-data/PropertyChart.tsx`
- `apps/umami/src/components/property-data/PropertyDateChart.tsx`
- `apps/umami/src/components/property-data/PropertyFilterBar.tsx`
- `apps/umami/src/components/property-data/PropertyFilterButton.tsx`
- `apps/umami/src/components/property-data/PropertyFilterEditForm.tsx`
- `apps/umami/src/components/property-data/PropertyFilterRecord.tsx`
- `apps/umami/src/components/property-data/PropertyFilters.tsx`
- `apps/umami/src/components/property-data/PropertyNumericChart.tsx`
- `apps/umami/src/components/share/SharedSharesTable.tsx`
- `apps/umami/src/components/share/SimpleShareCreateForm.tsx`
- `apps/umami/src/components/share/SimpleShareEditButton.tsx`
- `apps/umami/src/components/share/SimpleShareEditForm.tsx`
- `apps/umami/src/components/share/SimpleSharesTable.tsx`
- `apps/umami/src/components/svg/Calendar.tsx`
- `apps/umami/src/components/svg/Clock.tsx`
- `apps/umami/src/components/svg/Globe.tsx`
- `apps/umami/src/components/svg/Link.tsx`
- `apps/umami/src/components/svg/Moon.tsx`
- `apps/umami/src/components/svg/Sun.tsx`
- `apps/umami/src/declaration.d.ts`
- `apps/umami/src/i18n/request.ts`
- `apps/umami/src/index.ts`
- `apps/umami/src/lib/analytics-schema.ts`
- `apps/umami/src/lib/api-key.ts`
- `apps/umami/src/lib/auth.ts`
- `apps/umami/src/lib/collection-session.ts`
- `apps/umami/src/lib/cors.ts`
- `apps/umami/src/lib/country-codes.ts`
- `apps/umami/src/lib/data.ts`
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
- `apps/umami/src/lib/kafka.ts`
- `apps/umami/src/lib/load.ts`
- `apps/umami/src/lib/match-configured-path.ts`
- `apps/umami/src/lib/mcp/auth.ts`
- `apps/umami/src/lib/mcp/dispatch.ts`
- `apps/umami/src/lib/password.ts`
- `apps/umami/src/lib/react.ts`
- `apps/umami/src/lib/recorder.ts`
- `apps/umami/src/lib/replay.ts`
- `apps/umami/src/lib/request.ts`
- `apps/umami/src/lib/response.ts`
- `apps/umami/src/lib/return-url.ts`
- `apps/umami/src/lib/schema.ts`
- `apps/umami/src/lib/share.ts`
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
- `apps/umami/src/queries/sql/events/getEventDataArraySeries.ts`
- `apps/umami/src/queries/sql/events/getEventDataById.ts`
- `apps/umami/src/queries/sql/events/getEventDataDateSeries.ts`
- `apps/umami/src/queries/sql/events/getEventDataEvents.ts`
- `apps/umami/src/queries/sql/events/getEventDataFields.ts`
- `apps/umami/src/queries/sql/events/getEventDataNumericSeries.ts`
- `apps/umami/src/queries/sql/events/getEventDataNumericStats.ts`
- `apps/umami/src/queries/sql/events/getEventDataPivot.ts`
- `apps/umami/src/queries/sql/events/getEventDataProperties.ts`
- `apps/umami/src/queries/sql/events/getEventDataPropertySeries.ts`
- `apps/umami/src/queries/sql/events/getEventDataStats.ts`
- `apps/umami/src/queries/sql/events/getEventDataUsage.ts`
- `apps/umami/src/queries/sql/events/getEventDataValues.ts`
- `apps/umami/src/queries/sql/events/getEventExpandedMetrics.ts`
- `apps/umami/src/queries/sql/events/getEventMetrics.ts`
- `apps/umami/src/queries/sql/events/getEventStats.ts`
- `apps/umami/src/queries/sql/events/getEventUsage.ts`
- `apps/umami/src/queries/sql/events/getWebsiteEvents.ts`
- `apps/umami/src/queries/sql/events/getWebsiteEventStats.ts`
- `apps/umami/src/queries/sql/events/saveEvent.ts`
- `apps/umami/src/queries/sql/events/saveEventData.ts`
- `apps/umami/src/queries/sql/events/saveRevenue.ts`
- `apps/umami/src/queries/sql/getActiveVisitors.ts`
- `apps/umami/src/queries/sql/getChannelExpandedMetrics.ts`
- `apps/umami/src/queries/sql/getChannelMetrics.ts`
- `apps/umami/src/queries/sql/getRealtimeActivity.ts`
- `apps/umami/src/queries/sql/getRealtimeData.ts`
- `apps/umami/src/queries/sql/getValues.ts`
- `apps/umami/src/queries/sql/getWebsiteDateRange.ts`
- `apps/umami/src/queries/sql/getWebsiteStats.ts`
- `apps/umami/src/queries/sql/getWeeklyTraffic.ts`
- `apps/umami/src/queries/sql/heatmap/extractHeatmapEvents.ts`
- `apps/umami/src/queries/sql/heatmap/saveHeatmapEvents.ts`
- `apps/umami/src/queries/sql/index.ts`
- `apps/umami/src/queries/sql/pageviews/getPageviewExpandedMetrics.ts`
- `apps/umami/src/queries/sql/pageviews/getPageviewMetrics.ts`
- `apps/umami/src/queries/sql/pageviews/getPageviewStats.ts`
- `apps/umami/src/queries/sql/replays/getReplayChunks.ts`
- `apps/umami/src/queries/sql/replays/getReplayDistinctIds.ts`
- `apps/umami/src/queries/sql/replays/getSessionReplays.ts`
- `apps/umami/src/queries/sql/replays/saveRecording.ts`
- `apps/umami/src/queries/sql/revenue/getRevenueChart.ts`
- `apps/umami/src/queries/sql/revenue/getRevenueMetrics.ts`
- `apps/umami/src/queries/sql/revenue/getRevenueSessions.ts`
- `apps/umami/src/queries/sql/revenue/getRevenueStats.ts`
- `apps/umami/src/queries/sql/revenue/importedRevenue.ts`
- `apps/umami/src/queries/sql/sessions/createSession.ts`
- `apps/umami/src/queries/sql/sessions/getLinkedDistinctIds.ts`
- `apps/umami/src/queries/sql/sessions/getLinkedSessionIds.ts`
- `apps/umami/src/queries/sql/sessions/getSessionActivity.ts`
- `apps/umami/src/queries/sql/sessions/getSessionData.ts`
- `apps/umami/src/queries/sql/sessions/getSessionDataActivityStats.ts`
- `apps/umami/src/queries/sql/sessions/getSessionDataArraySeries.ts`
- `apps/umami/src/queries/sql/sessions/getSessionDataDateSeries.ts`
- `apps/umami/src/queries/sql/sessions/getSessionDataNumericSeries.ts`
- `apps/umami/src/queries/sql/sessions/getSessionDataNumericStats.ts`
- `apps/umami/src/queries/sql/sessions/getSessionDataPivot.ts`
- `apps/umami/src/queries/sql/sessions/getSessionDataProperties.ts`
- `apps/umami/src/queries/sql/sessions/getSessionDataPropertySeries.ts`
- `apps/umami/src/queries/sql/sessions/getSessionDataValues.ts`
- `apps/umami/src/queries/sql/sessions/getSessionExpandedMetrics.ts`
- `apps/umami/src/queries/sql/sessions/getSessionMetrics.ts`
- `apps/umami/src/queries/sql/sessions/getSessionStats.ts`
- `apps/umami/src/queries/sql/sessions/getWebsiteSession.ts`
- `apps/umami/src/queries/sql/sessions/getWebsiteSessions.ts`
- `apps/umami/src/queries/sql/sessions/getWebsiteSessionStats.ts`
- `apps/umami/src/queries/sql/sessions/saveSessionData.ts`
- `apps/umami/src/queries/sql/sessions/saveSessionLink.ts`
- `apps/umami/src/queries/sql/sessions/tryClaimAnonymousSession.ts`
- `apps/umami/src/queries/sql/sessions/updateSession.ts`
- `apps/umami/src/queries/sql/utm/getUTM.ts`
- `apps/umami/src/recorder/index.js`
- `apps/umami/src/store/cache.ts`
- `apps/umami/src/store/dashboard.ts`
- `apps/umami/src/store/replays.ts`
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
