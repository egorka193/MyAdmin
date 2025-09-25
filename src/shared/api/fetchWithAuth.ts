/* eslint-disable @typescript-eslint/no-explicit-any */
import { getToken, logout } from './authProvider';

export async function fetchWithAuth(input: RequestInfo, init: RequestInit = {}) {
  const token = getToken();
  const headers = new Headers(init.headers || {});

  if (init.method && init.method.toUpperCase() !== 'GET') {
    headers.set('Content-Type', headers.get('Content-Type') ?? 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(input, { ...init, headers });

  if (res.status === 401) {
    logout();
    const body = await res.json().catch(() => ({}));
    const message = body?.message ?? 'Unauthorized';
    const err: any = new Error(message);
    err.status = 401;
    throw err;
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = body?.message ?? `Ошибка ${res.status}`;
    const err: any = new Error(message);
    err.status = res.status;
    throw err;
  }

  return res;
}
