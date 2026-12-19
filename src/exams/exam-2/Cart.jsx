'use client';

import { useEffect, useState } from 'react';

const products = [
  { id: 'kbd', name: 'Keyboard', price: 49 },
  { id: 'mouse', name: 'Mouse', price: 25 },
  { id: 'hub', name: 'USB-C Hub', price: 35 },
];

export default function Cart() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(items.reduce((sum, item) => sum + item.price * item.qty, 0));
  }, []);

  function add(product) {
    const found = items.find((item) => item.id === product.id);

    if (found) {
      found.qty += 1;
    } else {
      items.push({ ...product, qty: 1 });
    }

    setItems(items);
  }

  function changeQty(id, qty) {
    setItems(items.map((item) => (item.id === id ? { ...item, qty } : item)));
  }

  return (
    <div>
      <h2>Cart</h2>

      {products.map((product) => (
        <button key={product.id} onClick={() => add(product)}>
          + {product.name}
        </button>
      ))}

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} ×{' '}
            <input
              type="number"
              min="1"
              value={item.qty}
              onChange={(e) => changeQty(item.id, Number(e.target.value))}
              style={{ width: 48 }}
            />
          </li>
        ))}
      </ul>

      <strong>Total: ${total.toFixed(2)}</strong>
    </div>
  );
}
