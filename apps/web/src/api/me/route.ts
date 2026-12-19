import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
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

export const GET = endpoint().handle(fetchHandler((ctx) => handleGET(ctx.req)));
