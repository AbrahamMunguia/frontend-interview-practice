import { pickCyclic } from '@/lib/delay';
import type { IOrder, TOrderStatus } from '@/types/order.types';

const statuses: readonly TOrderStatus[] = ['pending', 'shipped', 'delivered'];
const customers = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark Ind.', 'Wayne Ent.'] as const;

export const orders: IOrder[] = Array.from({ length: 30 }, (_, index) => ({
  id: `ORD-${1000 + index}`,
  customer: pickCyclic(customers, index),
  status: pickCyclic(statuses, index),
  total: Math.round(((index * 37) % 500) + 20.5),
}));
