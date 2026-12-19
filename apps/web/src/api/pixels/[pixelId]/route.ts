import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { z } from 'zod';
import { parseRequest } from '@/lib/request';
import { badRequest, json, ok, serverError, unauthorized } from '@/lib/response';
import { canDeletePixel, canUpdatePixel, canViewPixel } from '@/permissions';
import { deletePixel, getPixel, updatePixel } from '@/queries/prisma';

export async function handleGET(
  request: Request,
  { params }: { params: Promise<{ pixelId: string }> },
) {
  const { auth, error } = await parseRequest(request);

  if (error) {
    return error();
  }

  const { pixelId } = await params;

  if (!(await canViewPixel(auth, pixelId))) {
    return unauthorized();
  }

  const pixel = await getPixel(pixelId);

  return json(pixel);
}

export async function handlePOST(
  request: Request,
  { params }: { params: Promise<{ pixelId: string }> },
) {
  const schema = z.object({
    name: z.string().max(100).optional(),
    slug: z.string().min(8).max(100).optional(),
  });

  const { auth, body, error } = await parseRequest(request, schema);

  if (error) {
    return error();
  }

  const { pixelId } = await params;
  const { name, slug } = body;

  if (!(await canUpdatePixel(auth, pixelId))) {
    return unauthorized();
  }

  try {
    const pixel = await updatePixel(pixelId, { name, slug });

    return Response.json(pixel);
  } catch (e: any) {
    if (e.message.toLowerCase().includes('unique constraint') && e.message.includes('slug')) {
      return badRequest({ message: 'That slug is already taken.' });
    }

    return serverError(e);
  }
}

export async function handleDELETE(
  request: Request,
  { params }: { params: Promise<{ pixelId: string }> },
) {
  const { auth, error } = await parseRequest(request);

  if (error) {
    return error();
  }

  const { pixelId } = await params;

  if (!(await canDeletePixel(auth, pixelId))) {
    return unauthorized();
  }

  await deletePixel(pixelId);

  return ok();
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
export const DELETE = endpoint().handle(
  fetchHandler(ctx =>
    handleDELETE(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
      typeof handleDELETE
    >[1]),
  ),
);
