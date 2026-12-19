'use client';

import { useEffect, useState } from 'react';

export default function SessionTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setSeconds(seconds + 1);
    }, 1000);
  }, []);

  return <span>Session: {seconds}s</span>;
}
