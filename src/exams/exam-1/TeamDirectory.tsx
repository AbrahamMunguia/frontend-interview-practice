'use client';

import { useEffect, useState } from 'react';
import styles from './TeamDirectory.module.scss';

export default function TeamDirectory() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/users')
      .then((res) => res.json())
      .then((json: any) => {
        setUsers(json.data);
        setLoading(false);
      })
      .catch(() => setErr(true));
  }, []);

  const list = users.filter((u) => u.name.toLowerCase().includes(text.toLowerCase()));

  return (
    <div>
      <h1>Team directory</h1>

      <input
        className={styles.search}
        placeholder="Search people..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {err && <p>Something went wrong</p>}

      <ul className={styles.list}>
        {list.map((u) => (
          <li
            key={u.id}
            className={styles.card}
            onClick={() => {
              setUser(u);
              setOpen(true);
            }}
          >
            <div className={styles.avatar}>{u.name[0]}</div>
            <div>
              <strong>{u.name}</strong>
              <div>{u.role}</div>
              <small>{u.team}</small>
              {u.active ? <span className={styles.dot} /> : null}
            </div>
          </li>
        ))}
      </ul>

      {open && (
        <aside className={styles.panel}>
          <button onClick={() => setOpen(false)}>Close</button>
          <h2>{user.name}</h2>
          <p>{user.role}</p>
          <p>{user.email}</p>
          <p>{user.bio}</p>
        </aside>
      )}
    </div>
  );
}
