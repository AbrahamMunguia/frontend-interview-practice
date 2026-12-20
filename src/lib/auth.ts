import { NextResponse } from 'next/server';
import type { IApiError } from '@/types/api.types';

const credentials = { userName: '123', userKey: '123' } as const;

/** Returns a 401 response when the request lacks valid credentials, otherwise null. */
export function rejectUnauthorized(request: Request): NextResponse<IApiError> | null {
  const userName = request.headers.get('user-name');
  const userKey = request.headers.get('user-key');

  if (userName === credentials.userName && userKey === credentials.userKey) {
    return null;
  }

  const message =
    userName === null || userKey === null
      ? 'Unauthorized: missing "user-name" or "user-key" request header.'
      : 'Unauthorized: invalid "user-name" or "user-key".';

  return NextResponse.json({ message }, { status: 401 });
}
