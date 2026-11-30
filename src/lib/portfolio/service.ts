import { getSupabaseServer } from '@/lib/supabase/server';
import { SAMPLE_PORTFOLIOS } from './showcaseData';
import type { PortfolioProfile } from './types';

const DEV_BYPASS =
  process.env.NODE_ENV === 'development' &&
  process.env.NEXT_PUBLIC_DEV_BYPASS_AUTH === 'true';

const DEV_PROFILE: PortfolioProfile = {
  id: 'dev-profile',
  user_uid: 'dev-local-user',
  slug: 'usuario-local',
  full_name: 'Usuario Local',
  headline: 'Estudiante de DB Academy',
  bio: 'Este es un perfil local de prueba para revisar el diseño del portafolio.',
  location: 'Santo Domingo, RD',
  email_public: 'dev@local.test',
  phone_public: null,
  website_url: null,
  profile_image_url: null,
  profile_image_source: 'none',
  cover_image_url: null,
  is_public: false,
  status: 'draft',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'portfolio';
}

async function ensureUser(user: { uid: string; name: string | null; email: string | null }) {
  const db = getSupabaseServer();
  const { error } = await db.from('users').upsert(
    {
      uid: user.uid,
      display_name: user.name || user.email?.split('@')[0] || 'Usuario',
      role: 'student',
      preferred_language: 'es',
      preferred_theme: 'light',
    },
    { onConflict: 'uid', ignoreDuplicates: true },
  );
  if (error) throw error;
}

export async function getOrCreateProfile(user: { uid: string; name: string | null; email: string | null }): Promise<PortfolioProfile> {
  if (DEV_BYPASS && user.uid === 'dev-local-user') return DEV_PROFILE;

  const db = getSupabaseServer();
  await ensureUser(user);
  const existing = await db.from('portfolio_profiles').select('*').eq('user_uid', user.uid).maybeSingle();
  if (existing.error) throw existing.error;
  if (existing.data) return existing.data as PortfolioProfile;

  const base = slugify(user.name || user.email?.split('@')[0] || 'user');
  const slug = `${base}-${user.uid.slice(0, 6).toLowerCase()}`;
  const created = await db.from('portfolio_profiles').insert({
    user_uid: user.uid,
    slug,
    full_name: user.name || '',
    is_public: false,
    status: 'draft',
    profile_image_source: 'none',
  }).select('*').single();
  if (created.error) throw created.error;
  return created.data as PortfolioProfile;
}

export async function getMyProfile(user: { uid: string; name: string | null; email: string | null }) {
  return getOrCreateProfile(user);
}

export async function getPublicProfileBySlug(slug: string): Promise<PortfolioProfile | null> {
  if (DEV_BYPASS) {
    const sample = SAMPLE_PORTFOLIOS.find((p) => p.profile.slug === slug.toLowerCase());
    if (sample) return sample.profile;
    if (slug.toLowerCase() === DEV_PROFILE.slug) return { ...DEV_PROFILE, is_public: true, status: 'active' };
  }

  const db = getSupabaseServer();
  const { data, error } = await db
    .from('portfolio_profiles')
    .select('*')
    .eq('slug', slug.toLowerCase())
    .eq('is_public', true)
    .eq('status', 'active')
    .maybeSingle();
  if (error) throw error;
  return (data as PortfolioProfile | null) ?? null;
}

export type ProfileUpdate = Partial<Pick<PortfolioProfile,
  'slug' | 'full_name' | 'headline' | 'bio' | 'location' | 'email_public' | 'phone_public' | 'website_url' | 'profile_image_url' | 'profile_image_source' | 'cover_image_url' | 'is_public' | 'status'
>>;

export async function updateMyProfile(userUid: string, patch: ProfileUpdate): Promise<PortfolioProfile> {
  if (DEV_BYPASS && userUid === 'dev-local-user') {
    const safe: Partial<PortfolioProfile> = {};
    const allowed: (keyof ProfileUpdate)[] = ['slug','full_name','headline','bio','location','email_public','phone_public','website_url','profile_image_url','profile_image_source','cover_image_url','is_public','status'];
    for (const k of allowed) {
      if (k in patch) (safe as any)[k] = patch[k];
    }
    if (typeof safe.slug === 'string') safe.slug = slugify(safe.slug);
    return { ...DEV_PROFILE, ...safe, updated_at: new Date().toISOString() };
  }

  const db = getSupabaseServer();
  const safe: Record<string, unknown> = { updated_at: new Date().toISOString() };
  const allowed: (keyof ProfileUpdate)[] = ['slug','full_name','headline','bio','location','email_public','phone_public','website_url','profile_image_url','profile_image_source','cover_image_url','is_public','status'];
  for (const k of allowed) {
    if (k in patch) safe[k] = patch[k] as unknown;
  }
  if (typeof safe.slug === 'string') safe.slug = slugify(safe.slug);
  const { data, error } = await db.from('portfolio_profiles').update(safe).eq('user_uid', userUid).select('*').single();
  if (error) throw error;
  return data as PortfolioProfile;
}
