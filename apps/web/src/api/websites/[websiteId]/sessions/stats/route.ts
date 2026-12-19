import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { z } from 'zod';
import { getQueryFilters, parseRequest } from '@/lib/request';
import { json, unauthorized } from '@/lib/response';
import { filterParams, withPeriodDateRange } from '@/lib/schema';
import { canViewWebsiteSection } from '@/permissions';
import { getWebsiteSessionStats } from '@/queries/sql';

export async function handleGET(
  request: Request,
  { params }: { params: Promise<{ websiteId: string }> },
) {
  const schema = withPeriodDateRange({
    startAt: z.coerce.number().int(),
    endAt: z.coerce.number().int(),
    ...filterParams,
  });

  const { auth, query, error } = await parseRequest(request, schema);

  if (error) {
    return error();
  }

  const { websiteId } = await params;

  if (!(await canViewWebsiteSection(auth, websiteId, 'sessions'))) {
    return unauthorized();
  }

  const filters = await getQueryFilters(query, websiteId);

  const metrics = await getWebsiteSessionStats(websiteId, filters);

  const data = Object.keys(metrics[0]).reduce((obj, key) => {
    obj[key] = {
      value: Number(metrics[0][key]) || 0,
    };
    return obj;
  }, {});

  return json(data);
}

export const GET = endpoint().handle(
  fetchHandler(ctx =>
    handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
      typeof handleGET
    >[1]),
  ),
);
