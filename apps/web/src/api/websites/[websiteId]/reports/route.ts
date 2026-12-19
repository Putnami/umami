import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { z } from 'zod';
import { parseRequest } from '@/lib/request';
import { json, unauthorized } from '@/lib/response';
import { pagingParams, reportTypeParam } from '@/lib/schema';
import { canViewAuthenticatedWebsite } from '@/permissions';
import { getReports } from '@/queries/prisma';

export async function handleGET(
  request: Request,
  { params }: { params: Promise<{ websiteId: string }> },
) {
  const schema = z.object({
    type: reportTypeParam.optional(),
    ...pagingParams,
  });

  const { auth, query, error } = await parseRequest(request, schema);

  if (error) {
    return error();
  }

  const { websiteId } = await params;
  const { type, page, pageSize, search } = query;

  if (!(await canViewAuthenticatedWebsite(auth, websiteId))) {
    return unauthorized();
  }

  const data = await getReports(
    {
      where: {
        websiteId,
        type,
      },
    },
    {
      page,
      pageSize,
      search,
    },
  );

  return json(data);
}

export const GET = endpoint().handle(
  fetchHandler(ctx =>
    handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
      typeof handleGET
    >[1]),
  ),
);
