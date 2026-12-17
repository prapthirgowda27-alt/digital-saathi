import { getFirebaseIdToken } from '../lib/firebase.ts';

// Admin session token held strictly in memory (never stored in localStorage)
let adminTokenMemory: string | null = null;

export function setAuthToken(_token: string | null): void {
  // Firebase ID tokens are fetched fresh on demand via getFirebaseIdToken()
}

export function getAuthToken(): string | null {
  return null;
}

export function setAdminToken(token: string | null): void {
  adminTokenMemory = token;
}

export function getAdminToken(): string | null {
  return adminTokenMemory;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { useAdminToken?: boolean } = {}
): Promise<T> {
  const { useAdminToken, ...fetchOpts } = options;
  const headers = new Headers(fetchOpts.headers);
  if (typeof fetchOpts.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (useAdminToken) {
    if (adminTokenMemory) {
      headers.set('Authorization', `Bearer ${adminTokenMemory}`);
    } else {
      const fbToken = await getFirebaseIdToken();
      if (fbToken) headers.set('Authorization', `Bearer ${fbToken}`);
    }
  } else {
    const fbToken = await getFirebaseIdToken();
    if (fbToken) {
      headers.set('Authorization', `Bearer ${fbToken}`);
    }
  }

  const response = await fetch(path, { ...fetchOpts, headers });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}
