'use client';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- starter code, replace me
export default function Button({ children, color, small, off, onClick }: any) {
  return (
    <button
      onClick={onClick}
      disabled={off}
      style={{
        background: color === 'blue' ? '#2563eb' : color === 'red' ? '#dc2626' : 'transparent',
        color: color ? '#fff' : '#2563eb',
        border: color ? 'none' : '1px solid #2563eb',
        padding: small ? '4px 10px' : '10px 18px',
        fontSize: small ? 13 : 15,
        borderRadius: 6,
        opacity: off ? 0.5 : 1,
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
}
