import { endpoint } from '@putnami/application';
import { parseRequest } from '@/lib/request';
import { json } from '@/lib/response';
import type { Auth } from '@/lib/types';

export async function handleGET(request: Request) {
  const { auth, error } = await parseRequest(request);

  if (error) {
    return error();
  }

  return json(auth as Auth);
}

export const GET = endpoint().handle((ctx) => handleGET(ctx.req));
