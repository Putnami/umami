import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { getQueryFilters, parseRequest } from '@/lib/request';
import { json, unauthorized } from '@/lib/response';
import {
  filterParams,
  pagingParams,
  replayParams,
  searchParams,
  withDateRange,
} from '@/lib/schema';
import { canViewAuthenticatedWebsite } from '@/permissions';
import { getReplayDistinctIds, getSessionReplays } from '@/queries/sql';

export async function handleGET(
  request: Request,
  { params }: { params: Promise<{ websiteId: string }> },
) {
  const schema = withDateRange({
    ...filterParams,
    ...replayParams,
    ...pagingParams,
    ...searchParams,
  });

  const { auth, query, error } = await parseRequest(request, schema);

  if (error) {
    return error();
  }

  const { websiteId } = await params;

  if (!(await canViewAuthenticatedWebsite(auth, websiteId))) {
    return unauthorized();
  }

  const filters = await getQueryFilters(query, websiteId);

  const data = await getSessionReplays(websiteId, filters);
  const distinctIds = await getReplayDistinctIds(
    websiteId,
    data.data.map(({ id }) => id),
  );

  return json({
    ...data,
    data: data.data.map(row => ({ ...row, distinctIds: distinctIds[row.id] })),
  });
}

export const GET = endpoint().handle(
  fetchHandler(ctx =>
    handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
      typeof handleGET
    >[1]),
  ),
);
