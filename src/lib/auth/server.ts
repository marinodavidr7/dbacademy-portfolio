import { headers } from 'next/headers';
import { getFirebaseAdminAuth } from '@/lib/firebase/admin';

export type AuthUser = { uid: string; email: string | null; name: string | null };

export async function getAuthUser(): Promise<AuthUser | null> {
  const h = await headers();
  const auth = h.get('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return null;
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
