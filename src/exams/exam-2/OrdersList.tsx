'use client';

import { useEffect, useState } from 'react';
import type { IOrder, IOrdersResponse, TOrderFilter } from '@/types/order.types';
import styles from './OrdersDashboard.module.scss';

const filters: TOrderFilter[] = ['all', 'pending', 'shipped', 'delivered'];

export default function OrdersList() {
  const [status, setStatus] = useState<TOrderFilter>('all');
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    setLoad(true);

    fetch(`/api/orders?status=${status}`)
      .then((res) => res.json() as Promise<IOrdersResponse>)
      .then((json) => {
        setOrders(json.data);
        setLoad(false);
      });
  }, [status]);

  return (
    <div>
      <h2>Orders</h2>

      {filters.map((filter) => (
        <button
          key={filter}
          className={filter === status ? styles.active : undefined}
          onClick={() => setStatus(filter)}
        >
          {filter}
        </button>
      ))}

      {load ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {orders.map((order) => (
            <li key={order.id}>
              {order.id} · {order.customer} · <em>{order.status}</em> · ${order.total}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
