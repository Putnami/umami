import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import { parseRequest } from '@/lib/request';
import { json, notFound, ok, unauthorized } from '@/lib/response';
import { annotationSchema } from '@/lib/schema';
import { canUpdateWebsite, canViewSharedWebsiteFilters } from '@/permissions';
import { deleteAnnotation, getWebsiteAnnotation, updateAnnotation } from '@/queries/prisma';

export async function handleGET(
  request: Request,
  { params }: { params: Promise<{ websiteId: string; annotationId: string }> },
) {
  const { auth, error } = await parseRequest(request);

  if (error) {
    return error();
  }

  const { websiteId, annotationId } = await params;

  if (!(await canViewSharedWebsiteFilters(auth, websiteId))) {
    return unauthorized();
  }

  const annotation = await getWebsiteAnnotation(websiteId, annotationId);

  if (!annotation) {
    return notFound();
  }

  return json(annotation);
}

export async function handlePOST(
  request: Request,
  { params }: { params: Promise<{ websiteId: string; annotationId: string }> },
) {
  const { auth, body, error } = await parseRequest(request, annotationSchema);

  if (error) {
    return error();
  }

  const { websiteId, annotationId } = await params;
  const { date, allDay, note } = body;

  if (!(await canUpdateWebsite(auth, websiteId))) {
    return unauthorized();
  }

  const annotation = await getWebsiteAnnotation(websiteId, annotationId);

  if (!annotation) {
    return notFound();
  }

  const result = await updateAnnotation(annotationId, { date, allDay, note });

  return json(result);
}

export async function handleDELETE(
  request: Request,
  { params }: { params: Promise<{ websiteId: string; annotationId: string }> },
) {
  const { auth, error } = await parseRequest(request);

  if (error) {
    return error();
  }

  const { websiteId, annotationId } = await params;

  if (!(await canUpdateWebsite(auth, websiteId))) {
    return unauthorized();
  }

  const annotation = await getWebsiteAnnotation(websiteId, annotationId);

  if (!annotation) {
    return notFound();
  }

  await deleteAnnotation(annotationId);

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
