import { headers } from 'next/headers';
import { getFirebaseAdminAuth } from '@/lib/firebase/admin';

export type AuthUser = { uid: string; email: string | null; name: string | null };

const DEV_BYPASS =
  process.env.NODE_ENV === 'development' &&
  process.env.NEXT_PUBLIC_DEV_BYPASS_AUTH === 'true';

export async function getAuthUser(): Promise<AuthUser | null> {
  const h = await headers();
  const auth = h.get('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return null;

  if (DEV_BYPASS && token === 'dev-bypass-token') {
    return { uid: 'dev-local-user', email: 'dev@local.test', name: 'Usuario Local' };
  }

  try {
    const decoded = await getFirebaseAdminAuth().verifyIdToken(token);
    return { uid: decoded.uid, email: decoded.email ?? null, name: decoded.name ?? null };
  } catch {
    return null;
  }
}

export async function requireAuthUser(): Promise<AuthUser> {
  const user = await getAuthUser();
  if (!user) throw new Error('UNAUTHORIZED');
  return user;
}
