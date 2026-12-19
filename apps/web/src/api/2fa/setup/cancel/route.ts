import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';
import prisma from '@/lib/prisma';
import { parseRequest } from '@/lib/request';
import { json, notFound } from '@/lib/response';

export async function handlePOST(request: Request) {
  if (process.env.CLOUD_MODE) {
    return notFound();
  }

  const { auth, error } = await parseRequest(request, null, { allowTwoFactorSetup: true });

  if (error) {
    return error();
  }

  const userId = auth.user.id;

  await prisma.client.twoFactorAuth.deleteMany({
    where: { userId, isEnabled: false },
  });

  return json({ ok: true });
}

export const POST = endpoint().handle(fetchHandler((ctx) => handlePOST(ctx.req)));
