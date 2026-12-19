import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { z } from 'zod';
import { ENTITY_TYPE } from '@/lib/constants';
import { uuid } from '@/lib/crypto';
import { getRandomChars } from '@/lib/generate';
import { parseRequest } from '@/lib/request';
import { json, unauthorized } from '@/lib/response';
import { anyObjectParam, filterParams, pagingParams } from '@/lib/schema';
import { canUpdatePixel, canViewPixel } from '@/permissions';
import { createShare, getSharesByEntityId } from '@/queries/prisma';

export async function handleGET(
  request: Request,
  { params }: { params: Promise<{ pixelId: string }> },
) {
  const schema = z.object({
    ...filterParams,
    ...pagingParams,
  });

  const { auth, query, error } = await parseRequest(request, schema);

  if (error) {
    return error();
  }

  const { pixelId } = await params;
  const { page, pageSize, search } = query;

  // Listing returns every share slug, so it requires a signed-in user's own access.
  // A share token for this pixel does not grant it.
  if (!(await canViewPixel({ user: auth.user }, pixelId))) {
    return unauthorized();
  }

  const data = await getSharesByEntityId(pixelId, {
    page,
    pageSize,
    search,
  });

  return json(data);
}

export async function handlePOST(
  request: Request,
  { params }: { params: Promise<{ pixelId: string }> },
) {
  const schema = z.object({
    name: z.string().max(200),
    parameters: anyObjectParam.optional(),
  });

  const { auth, body, error } = await parseRequest(request, schema);

  if (error) {
    return error();
  }

  const { pixelId } = await params;
  const { name, parameters } = body;
  const shareParameters = parameters ?? {};

  if (!(await canUpdatePixel(auth, pixelId))) {
    return unauthorized();
  }

  const share = await createShare({
    id: uuid(),
    entityId: pixelId,
    shareType: ENTITY_TYPE.pixel,
    name,
    slug: getRandomChars(16),
    parameters: shareParameters,
  });

  return json(share);
}

export const GET = endpoint().handle(
  fetchHandler(ctx =>
    handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
      typeof handleGET
    >[1]),
  ),
);
export const POST = endpoint().handle(
  fetchHandler(ctx =>
    handlePOST(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
      typeof handlePOST
    >[1]),
  ),
);
