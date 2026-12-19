import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import redis from '@/lib/redis';
import { parseRequest } from '@/lib/request';
import { ok } from '@/lib/response';

export async function handlePOST(request: Request) {
  const { auth, error } = await parseRequest(request, null, { allowTwoFactorSetup: true });

  if (error) {
    return error();
  }

  if (redis.enabled && auth?.authKey) {
    await redis.client.del(auth.authKey);
  }

  return ok();
}

export const POST = endpoint().handle(fetchHandler((ctx) => handlePOST(ctx.req)));
