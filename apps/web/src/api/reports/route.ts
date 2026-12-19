import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { z } from 'zod';
import { uuid } from '@/lib/crypto';
import { parseRequest } from '@/lib/request';
import { json, unauthorized } from '@/lib/response';
import { pagingParams, reportSchema, reportTypeParam } from '@/lib/schema';
import {
  getReportSection,
  canUpdateWebsite,
  canViewAuthenticatedWebsite,
  canViewWebsiteSection,
} from '@/permissions';
import { createReport, getReports } from '@/queries/prisma';

export async function handleGET(request: Request) {
  const schema = z.object({
    websiteId: z.uuid(),
    type: reportTypeParam.optional(),
    ...pagingParams,
  });

  const { auth, query, error } = await parseRequest(request, schema);

  if (error) {
    return error();
  }

  const { page, search, pageSize, websiteId, type } = query;
  const filters = {
    page,
    pageSize,
    search,
  };

  const section = getReportSection(type);
  const canView = section
    ? await canViewWebsiteSection(auth, websiteId, section)
    : await canViewAuthenticatedWebsite(auth, websiteId);

  if (!canView) {
    return unauthorized();
  }

  const data = await getReports(
    {
      where: {
        websiteId,
        type,
        website: {
          deletedAt: null,
        },
      },
    },
    filters,
  );

  return json(data);
}

export async function handlePOST(request: Request) {
  const { auth, body, error } = await parseRequest(request, reportSchema);

  if (error) {
    return error();
  }

  const { websiteId, type, name, description, parameters } = body;

  if (!(await canUpdateWebsite(auth, websiteId))) {
    return unauthorized();
  }

  const result = await createReport({
    id: uuid(),
    userId: auth.user.id,
    websiteId,
    type,
    name,
    description: description || '',
    parameters,
  });

  return json(result);
}

export const GET = endpoint().handle(fetchHandler((ctx) => handleGET(ctx.req)));
export const POST = endpoint().handle(fetchHandler((ctx) => handlePOST(ctx.req)));
