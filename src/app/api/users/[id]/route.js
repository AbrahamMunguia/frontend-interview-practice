import { NextResponse } from 'next/server';
import { users } from '@/data/users';
import { wait, randomBetween } from '@/lib/delay';

export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  await wait(randomBetween(200, 900));

  const user = users.find((item) => item.id === Number(params.id));

  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 404 });
  }

  return NextResponse.json({ data: user });
}
