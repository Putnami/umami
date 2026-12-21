// /teams/:teamId/websites/[websiteId]/(reports)/attribution serves the page of the same path outside the team: the
// Next.js app rewrote /teams/:teamId/* to /*, and page routes have no rewrite in Putnami.
export { default } from '@/app/(main)/websites/[websiteId]/(reports)/attribution/page';
