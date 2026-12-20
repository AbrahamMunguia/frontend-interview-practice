import { NextResponse } from 'next/server';
import { users } from '@/data/users';
import { wait, randomBetween } from '@/lib/delay';
import { rejectUnauthorized } from '@/lib/auth';
import type { IApiError, IItemResponse } from '@/types/api.types';
import type { IUser } from '@/types/user.types';

export const dynamic = 'force-dynamic';

interface IRouteContext {
  params: { id: string };
}

export async function GET(
  request: Request,
  { params }: IRouteContext,
): Promise<NextResponse<IItemResponse<IUser> | IApiError>> {
  const unauthorized = rejectUnauthorized(request);
  if (unauthorized) {
    return unauthorized;
  }

  await wait(randomBetween(200, 900));

  const user = users.find((item) => item.id === Number(params.id));

  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 404 });
  }

  return NextResponse.json({ data: user });
}
