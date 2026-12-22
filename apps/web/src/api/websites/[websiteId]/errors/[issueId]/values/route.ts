import { endpoint } from '@putnami/application';
import { errorAccess } from '@/lib/errors/access';
import { errorValuesQuerySchema } from '@/lib/errors/schema';
import { json } from '@/lib/response';
import { getErrorValues } from '@/queries/sql/errors/query';

export async function handleGET(
  request: Request,
  context: { params: Promise<{ websiteId: string; issueId: string }> },
) {
  const params = await context.params;
  const access = await errorAccess(request, params, errorValuesQuerySchema);
  if (access.response) return access.response;
  return json(await getErrorValues(access.scope, access.query, params.issueId));
}

export const GET = endpoint().handle(ctx =>
  handleGET(ctx.req, { params: Promise.resolve(ctx.params) } as unknown as Parameters<
    typeof handleGET
  >[1]),
);
