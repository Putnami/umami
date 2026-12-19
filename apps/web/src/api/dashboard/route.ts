import { z } from 'zod';
import { hasValidBoardReports } from '@/permissions';
import { parseRequest } from '@/lib/request';
import { badRequest, json, unauthorized } from '@/lib/response';
import { createBoard, getBoard, updateBoard } from '@/queries/prisma';
import { endpoint } from '@putnami/application';
import { fetchHandler } from '@/lib/server/fetch-handler';

export async function handleGET(request: Request) {
  const { auth, error } = await parseRequest(request);

  if (error) {
    return error();
  }

  const board = await getBoard(auth.user.id);

  if (board && board.userId !== auth.user.id) {
    return unauthorized();
  }

  return json(board);
}

export async function handlePOST(request: Request) {
  const schema = z.object({
    name: z.string().max(200).optional(),
    description: z.string().max(500).optional(),
    parameters: z.object({}).passthrough().optional(),
  });

  const { auth, body, error } = await parseRequest(request, schema);

  if (error) {
    return error();
  }

  const userId = auth.user.id;
  const existing = await getBoard(userId);

  if (existing && existing.userId !== userId) {
    return unauthorized();
  }

  const data = {
    name: body.name,
    description: body.description,
    parameters: body.parameters ?? {},
  };

  if (!(await hasValidBoardReports(existing?.type ?? 'dashboard', data.parameters))) {
    return badRequest({ message: 'Board contains invalid saved reports.' });
  }

  if (existing) {
    const result = await updateBoard(userId, data);

    return json(result);
  }

  const result = await createBoard({
    id: userId,
    type: 'dashboard',
    userId,
    ...data,
  });

  return json(result);
}

export const GET = endpoint().handle(fetchHandler((ctx) => handleGET(ctx.req)));
export const POST = endpoint().handle(fetchHandler((ctx) => handlePOST(ctx.req)));
