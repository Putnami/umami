import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { parseRequest } from '@/lib/request';
import { json, unauthorized } from '@/lib/response';
import { canViewWebsiteSection } from '@/permissions';
import { getActiveVisitors } from '@/queries/sql';

export async function handleGET(
  request: Request,
  { params }: { params: Promise<{ websiteId: string }> },
) {
  const { auth, error } = await parseRequest(request);

  if (error) {
    return error();
  }

  const { websiteId } = await params;

  if (!(await canViewWebsiteSection(auth, websiteId, ['overview', 'realtime']))) {
    return unauthorized();
  }

  const visitors = await getActiveVisitors(websiteId);

  return json(visitors);
}

export const GET = endpoint().handle(
  fetchHandler(ctx =>
    handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
      typeof handleGET
    >[1]),
  ),
);
