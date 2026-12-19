import { NextResponse } from 'next/server';
import { orders } from '@/data/orders';
import { wait } from '@/lib/delay';

export const dynamic = 'force-dynamic';

const latencyByStatus = { all: 600, pending: 2000, shipped: 250, delivered: 900 };

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') || 'all';

  await wait(latencyByStatus[status] ?? 600);

  const data = status === 'all' ? orders : orders.filter((order) => order.status === status);

  return NextResponse.json({ data, status });
}
