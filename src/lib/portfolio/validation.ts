import type { PortfolioProfile } from './types';

export const RESERVED_SLUGS = new Set([
  'dashboard',
  'api',
  'login',
  'auth',
  'admin',
  '_next',
  'static',
  'public',
  'assets',
  'favicon.ico',
  'robots.txt',
  'sitemap.xml',
]);

export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_ALLOWED_REGEX = /^[+\d\s().-]+$/;

export type ProfileValidationField =
  | 'full_name'
  | 'slug'
  | 'email_public'
  | 'phone_public'
  | 'website_url'
  | 'profile_image_url'
  | 'cover_image_url';

export type ProfileValidationErrors = Partial<Record<ProfileValidationField, string>>;

export function normalizeSlug(input: string): string {
  return (
    input
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60)
  );
}

export function isValidHttpUrl(value: string, requireHttps = false): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    const allowedProtocol = requireHttps
      ? parsed.protocol === 'https:'
      : parsed.protocol === 'https:' || parsed.protocol === 'http:';
    if (!allowedProtocol) return false;
    const host = parsed.hostname;
    if (!host || !host.includes('.') || host.startsWith('.') || host.endsWith('.')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function validateProfileFields(
  profile: Pick<
    PortfolioProfile,
    | 'full_name'
    | 'slug'
    | 'email_public'
    | 'phone_public'
    | 'website_url'
    | 'profile_image_url'
    | 'cover_image_url'
    | 'is_public'
  >
): ProfileValidationErrors {
  const errors: ProfileValidationErrors = {};

  const slug = profile.slug ?? '';
  if (!slug.trim()) {
    errors.slug = 'El slug es obligatorio para generar tu URL pública.';
  } else if (slug.length < 3 || slug.length > 60) {
    errors.slug = 'El slug debe tener entre 3 y 60 caracteres.';
  } else if (!SLUG_REGEX.test(slug)) {
    errors.slug =
      'Usa solo minúsculas, números y guiones simples sin espacios (ej. camila-mendoza).';
  } else if (RESERVED_SLUGS.has(slug)) {
    errors.slug = 'Este slug está reservado por el sistema. Elige otro.';
  }

  const fullName = (profile.full_name ?? '').trim();
  if (fullName.length > 0 && fullName.length < 2) {
    errors.full_name = 'El nombre debe tener al menos 2 caracteres.';
  } else if (profile.is_public && fullName.length < 2) {
    errors.full_name = 'Ingresa tu nombre completo para publicar el portafolio.';
  } else if (fullName.length > 100) {
    errors.full_name = 'El nombre no debe exceder 100 caracteres.';
  }

  const email = (profile.email_public ?? '').trim();
  if (email && (!EMAIL_REGEX.test(email) || email.length > 120)) {
    errors.email_public = 'Ingresa un correo electrónico válido (ej. nombre@dominio.com).';
  }

  const phone = (profile.phone_public ?? '').trim();
  if (phone) {
    const digits = phone.replace(/\D/g, '');
    if (!PHONE_ALLOWED_REGEX.test(phone) || digits.length < 7 || digits.length > 15) {
      errors.phone_public =
        'Ingresa un teléfono válido de 7 a 15 dígitos (ej. +1 809 555 0100).';
    }
  }

  const website = (profile.website_url ?? '').trim();
  if (website && !isValidHttpUrl(website, false)) {
    errors.website_url =
      'Ingresa una URL válida con https:// o http:// (ej. https://tusitio.dev).';
  }

  const avatarUrl = (profile.profile_image_url ?? '').trim();
  if (avatarUrl && !isValidHttpUrl(avatarUrl, true)) {
    errors.profile_image_url =
      'La foto de perfil debe ser una URL válida que comience con https://.';
  }

  const coverUrl = (profile.cover_image_url ?? '').trim();
  if (coverUrl && !isValidHttpUrl(coverUrl, true)) {
    errors.cover_image_url =
      'La imagen de portada debe ser una URL válida que comience con https://.';
  }

  return errors;
}
