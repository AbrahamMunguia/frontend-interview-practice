'use client';

import Cart from './Cart';
import SessionTimer from './SessionTimer';
import OrdersList from './OrdersList';
import Notes from './Notes';
import styles from './OrdersDashboard.module.scss';

export default function OrdersDashboard() {
  return (
    <div>
      <header className={styles.header}>
        <h1>Orders dashboard</h1>
        <SessionTimer />
      </header>

      <div className={styles.grid}>
        <section className={styles.box}>
          <OrdersList />
        </section>
        <section className={styles.box}>
          <Cart />
        </section>
        <section className={styles.box}>
          <Notes />
        </section>
      </div>
    </div>
  );
}
