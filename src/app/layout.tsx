import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Frontend Interview Practice',
  description: 'Hands-on exams for junior frontend developers',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: '12px 16px', borderBottom: '1px solid #e4e7eb', background: '#fff' }}>
          <Link href="/">Home</Link> · <Link href="/exam-1">Exam 1</Link> · <Link href="/exam-2">Exam 2</Link> ·{' '}
          <Link href="/exam-3">Exam 3</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
