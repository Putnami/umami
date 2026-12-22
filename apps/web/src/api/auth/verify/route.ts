import { endpoint } from '@putnami/application';
import { addTeamBillingStatus } from '@/lib/load';
import { parseRequest } from '@/lib/request';
import { json } from '@/lib/response';
import { getAllUserTeams } from '@/queries/prisma';

export async function handlePOST(request: Request) {
  const { auth, error } = await parseRequest(request, null, { allowTwoFactorSetup: true });

  if (error) {
    return error();
  }

  const teams = await addTeamBillingStatus(await getAllUserTeams(auth.user.id));

  return json({ ...auth.user, passwordChangeRequired: !!auth.passwordChangeRequired, teams });
}

export const POST = endpoint().handle((ctx) => handlePOST(ctx.req));
