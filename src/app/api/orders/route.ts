import { NextResponse } from 'next/server';
import { orders } from '@/data/orders';
import { wait } from '@/lib/delay';
import type { IOrdersResponse, TOrderFilter } from '@/types/order.types';

export const dynamic = 'force-dynamic';

const latencyByFilter: Record<TOrderFilter, number> = { all: 600, pending: 2000, shipped: 250, delivered: 900 };

function toOrderFilter(value: string | null): TOrderFilter {
  return value === 'pending' || value === 'shipped' || value === 'delivered' ? value : 'all';
}

export async function GET(request: Request): Promise<NextResponse<IOrdersResponse>> {
  const { searchParams } = new URL(request.url);
  const status = toOrderFilter(searchParams.get('status'));

  await wait(latencyByFilter[status]);

  const data = status === 'all' ? orders : orders.filter((order) => order.status === status);

  return NextResponse.json({ data, status });
}
