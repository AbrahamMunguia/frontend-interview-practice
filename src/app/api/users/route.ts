import { NextResponse } from 'next/server';
import { users } from '@/data/users';
import { wait, randomBetween } from '@/lib/delay';
import { rejectUnauthorized } from '@/lib/auth';
import type { IApiError, IPaginatedResponse } from '@/types/api.types';
import type { TUserSummary } from '@/types/user.types';

export const dynamic = 'force-dynamic';

export async function GET(request: Request): Promise<NextResponse<IPaginatedResponse<TUserSummary> | IApiError>> {
  const unauthorized = rejectUnauthorized(request);
  if (unauthorized) {
    return unauthorized;
  }

  const { searchParams } = new URL(request.url);
  const query = (searchParams.get('q') ?? '').trim().toLowerCase();
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const limit = Math.min(50, Math.max(1, Number(searchParams.get('limit')) || 10));

  await wait(randomBetween(300, 1200));

  // Roughly 1 in 8 requests fails, like a real flaky backend.
  if (searchParams.get('fail') === '1' || Math.random() < 0.125) {
    return NextResponse.json({ message: 'Service unavailable' }, { status: 503 });
  }

  const filtered = query
    ? users.filter((user) =>
        [user.name, user.email, user.role, user.team].some((field) => field.toLowerCase().includes(query)),
      )
    : users;

  const totalPages = Math.max(1, Math.ceil(filtered.length / limit));
  const start = (page - 1) * limit;
  const data: TUserSummary[] = filtered
    .slice(start, start + limit)
    .map(({ id, name, role, team, active }) => ({ id, name, role, team, active }));

  return NextResponse.json({ data, page, limit, total: filtered.length, totalPages });
}
