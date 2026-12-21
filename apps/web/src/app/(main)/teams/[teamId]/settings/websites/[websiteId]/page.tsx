// /teams/:teamId/settings/websites/[websiteId] serves the page of the same path outside the team: the
// Next.js app rewrote /teams/:teamId/* to /*, and page routes have no rewrite in Putnami.
export { default } from '@/app/(main)/settings/websites/[websiteId]/page';
