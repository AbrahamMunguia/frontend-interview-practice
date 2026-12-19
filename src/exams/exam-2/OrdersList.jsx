'use client';

import { useEffect, useState } from 'react';
import styles from './OrdersDashboard.module.scss';

const filters = ['all', 'pending', 'shipped', 'delivered'];

export default function OrdersList() {
  const [status, setStatus] = useState('all');
  const [orders, setOrders] = useState([]);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    setLoad(true);

    fetch(`/api/orders?status=${status}`)
      .then((res) => res.json())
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
