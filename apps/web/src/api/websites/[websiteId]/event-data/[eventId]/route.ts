import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { parseRequest } from '@/lib/request';
import { json, unauthorized } from '@/lib/response';
import { canViewWebsiteSectionRows } from '@/permissions';
import { getEventDataById } from '@/queries/sql/events/getEventDataById';

export async function handleGET(
  request: Request,
  { params }: { params: Promise<{ websiteId: string; eventId: string }> },
) {
  const { auth, error } = await parseRequest(request);

  if (error) {
    return error();
  }

  const { websiteId, eventId } = await params;

  if (!(await canViewWebsiteSectionRows(auth, websiteId, 'events'))) {
    return unauthorized();
  }

  const data = await getEventDataById(websiteId, eventId);

  return json(data);
}

export const GET = endpoint().handle(
  fetchHandler(ctx =>
    handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
      typeof handleGET
    >[1]),
  ),
);
