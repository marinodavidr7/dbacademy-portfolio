'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Eye,
  GripVertical,
  LogOut,
  Plus,
  Save,
  X,
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import type { PortfolioProfile } from '@/lib/portfolio/types';
import { normalizeSlug, validateProfileFields } from '@/lib/portfolio/validation';
import {
  MAX_SKILLS,
  MAX_SKILL_LENGTH,
  SUGGESTED_SKILLS,
  loadUserSkills,
  moveSkillItem,
  parseSkillTagsInput,
  saveUserSkills,
} from '@/lib/firebase/skills';
import { PortfolioView } from '@/components/PortfolioView';
import { SAMPLE_PORTFOLIOS, type PortfolioSkillGroup } from '@/lib/portfolio/showcaseData';

export default function DashboardPage() {
  const { user, loading, error: authError, signInGoogle, logout, getToken } = useAuth();
  const [profile, setProfile] = useState<PortfolioProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileLoadError, setProfileLoadError] = useState<string | null>(null);
  const [profileReload, setProfileReload] = useState(0);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [skillError, setSkillError] = useState<string | null>(null);
  const [skillSyncState, setSkillSyncState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [draggedSkillIdx, setDraggedSkillIdx] = useState<number | null>(null);
  const [dragOverSkillIdx, setDragOverSkillIdx] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [includeSampleSections, setIncludeSampleSections] = useState(true);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);
    setProfileLoading(true);
    setProfileLoadError(null);
    (async () => {
      try {
        const token = await getToken();
        const res = await fetch('/api/portfolio/me', {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
          signal: controller.signal,
        });
        const raw = await res.text();
        let data: any = null;
        try { data = raw ? JSON.parse(raw) : null; } catch { data = null; }
        if (!active) return;
        if (res.ok && data?.profile) {
          setProfile(data.profile);
          setProfileLoadError(null);
        } else {
          const text = data?.error || (raw && !raw.startsWith('<') ? raw.slice(0, 180) : '');
          setProfileLoadError(text || `No se pudo cargar el perfil (HTTP ${res.status}).`);
        }
      } catch (err) {
        if (!active) return;
        if (err instanceof DOMException && err.name === 'AbortError') {
          setProfileLoadError('La carga del perfil tardó demasiado. Verifica la sesión o reintenta.');
        } else {
          setProfileLoadError(err instanceof Error ? err.message : 'Error cargando perfil');
        }
      } finally {
        window.clearTimeout(timeoutId);
        if (active) setProfileLoading(false);
      }
    })();

    (async () => {
      try {
        const loadedSkills = await loadUserSkills(user.uid);
        if (!active) return;
        setSkills(loadedSkills);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(
            `dbacademy_skills_${user.uid}`,
            JSON.stringify(loadedSkills)
          );
        }
      } catch {
        if (!active || typeof window === 'undefined') return;
        const cached = window.localStorage.getItem(`dbacademy_skills_${user.uid}`);
        if (cached) {
          try {
            const parsed = JSON.parse(cached);
            if (Array.isArray(parsed)) {
              setSkills(parsed.filter((item): item is string => typeof item === 'string'));
            }
          } catch {
            // Ignore malformed local cache
          }
        }
      }
    })();

    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, [user, getToken, profileReload]);

  const fieldErrors = useMemo(
    () => (profile ? validateProfileFields(profile) : {}),
    [profile]
  );
  const errorCount = Object.keys(fieldErrors).length;
  const hasErrors = errorCount > 0;

  const normalizedSlugSuggestion = useMemo(() => {
    if (!profile) return '';
    const candidate = normalizeSlug(profile.slug);
    return candidate && candidate !== profile.slug && candidate.length >= 3 ? candidate : '';
  }, [profile]);

  const updateProfile = (patch: Partial<PortfolioProfile>) => {
    setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
    setMsg(null);
  };

  const commitSkillsUpdate = async (nextSkills: string[]) => {
    setSkills(nextSkills);
    if (!user) return;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(`dbacademy_skills_${user.uid}`, JSON.stringify(nextSkills));
    }
    setSkillSyncState('saving');
    try {
      await saveUserSkills(user.uid, nextSkills);
      setSkillSyncState('saved');
    } catch {
      setSkillSyncState('error');
    }
  };

  const handleAddSkills = (rawValue: string) => {
    const candidates = parseSkillTagsInput(rawValue);
    if (candidates.length === 0) {
      setSkillError('Escribe al menos una habilidad técnica.');
      return;
    }

    const next = [...skills];
    const existingKeys = new Set(next.map((s) => s.toLowerCase()));
    let addedCount = 0;

    for (const candidate of candidates) {
      if (candidate.length > MAX_SKILL_LENGTH) {
        setSkillError(`Cada etiqueta debe tener máximo ${MAX_SKILL_LENGTH} caracteres.`);
        return;
      }
      if (next.length >= MAX_SKILLS) {
        setSkillError(`Puedes añadir hasta ${MAX_SKILLS} habilidades técnicas.`);
        return;
      }
      if (existingKeys.has(candidate.toLowerCase())) {
        continue;
      }
      existingKeys.add(candidate.toLowerCase());
      next.push(candidate);
      addedCount += 1;
    }

    if (addedCount === 0) {
      setSkillError('Esa habilidad ya está en tu lista.');
      return;
    }

    setSkillError(null);
    setSkillInput('');
    void commitSkillsUpdate(next);
  };

  const handleRemoveSkill = (index: number) => {
    setSkillError(null);
    const next = skills.filter((_, idx) => idx !== index);
    void commitSkillsUpdate(next);
  };

  const handleMoveSkill = (fromIndex: number, toIndex: number) => {
    const next = moveSkillItem(skills, fromIndex, toIndex);
    if (next === skills) return;
    setSkillError(null);
    void commitSkillsUpdate(next);
  };

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!profile) return;

    const currentErrors = validateProfileFields(profile);
    if (Object.keys(currentErrors).length > 0) {
      setMsg({
        type: 'err',
        text: 'Corrige los campos marcados en rojo antes de guardar.',
      });
      return;
    }

    setSaving(true);
    setMsg(null);
    const sanitizedProfile: PortfolioProfile = {
      ...profile,
      slug: profile.slug.trim(),
      full_name: profile.full_name.trim(),
      email_public: profile.email_public?.trim() || null,
      phone_public: profile.phone_public?.trim() || null,
      website_url: profile.website_url?.trim() || null,
      profile_image_url: profile.profile_image_url?.trim() || null,
      profile_image_source: profile.profile_image_url?.trim() ? 'url' : 'none',
      cover_image_url: profile.cover_image_url?.trim() || null,
    };

    if (user) {
      try {
        await saveUserSkills(user.uid, skills);
        setSkillSyncState('saved');
      } catch {
        setSkillSyncState('error');
      }
    }

    const token = await getToken();
    const res = await fetch('/api/portfolio/me', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(sanitizedProfile),
    });
    const data = await res.json();
    setSaving(false);
    if (res.ok) {
      setProfile(data.profile);
      setMsg({ type: 'ok', text: 'Cambios guardados en tu portafolio.' });
    } else {
      setMsg({ type: 'err', text: data.error || 'Error guardando cambios.' });
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 text-sm text-zinc-500">
        Cargando estudio de portafolio...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-zinc-50">
        <header className="bg-white border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-zinc-950"
            >
              DB Academy
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              Volver al inicio
            </Link>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-6">
          <div className="bg-white border border-zinc-200 rounded-2xl p-8 sm:p-10 max-w-md w-full space-y-6">
            <div className="space-y-2">
              <p className="font-serif italic text-sm text-blue-700">
                Estudio de Portafolio
              </p>
              <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                Accede a tu perfil DB Academy
              </h1>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Inicia sesión con tu cuenta de Google para editar tu portafolio, configurar tu URL
                pública y publicar tus proyectos.
              </p>
            </div>

            {authError ? (
              <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-4">
                Configura Firebase en <code className="font-mono">.env.local</code>. {authError}
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  type="button"
                  disabled={signingIn}
                  onClick={async () => {
                    setSignInError(null);
                    setSigningIn(true);
                    try {
                      await signInGoogle();
                    } catch (err) {
                      const code =
                        err && typeof err === 'object' && 'code' in err
                          ? String((err as { code?: unknown }).code)
                          : '';
                      if (code === 'auth/popup-blocked') {
                        setSignInError(
                          'El navegador bloqueó la ventana emergente de Google. Permite las ventanas emergentes o abre el estudio en una pestaña nueva.'
                        );
                      } else if (code === 'auth/popup-closed-by-user') {
                        setSignInError(
                          'Cerraste la ventana de Google antes de completar el acceso. Inténtalo de nuevo.'
                        );
                      } else if (code === 'auth/cancelled-popup-request') {
                        setSignInError(
                          'Se canceló la solicitud anterior de inicio de sesión. Haz clic nuevamente para intentarlo.'
                        );
                      } else if (code === 'auth/unauthorized-domain') {
                        setSignInError(
                          'Este dominio aún no está autorizado en Firebase Authentication (Authorized domains).'
                        );
                      } else if (code === 'auth/operation-not-allowed') {
                        setSignInError(
                          'El proveedor de Google no está habilitado en Firebase Authentication para este proyecto.'
                        );
                      } else if (code === 'auth/web-storage-unsupported') {
                        setSignInError(
                          'Tu navegador bloqueó el almacenamiento necesario para el acceso embebido. Abre el estudio en una pestaña nueva para iniciar sesión.'
                        );
                      } else if (code === 'auth/network-request-failed') {
                        setSignInError(
                          'No se pudo conectar con la ventana de autenticación de Google. Abre el estudio en una pestaña nueva e inténtalo allí.'
                        );
                      } else {
                        setSignInError(
                          err instanceof Error
                            ? err.message
                            : 'No se pudo completar el inicio de sesión con Google.'
                        );
                      }
                    } finally {
                      setSigningIn(false);
                    }
                  }}
                  className="w-full rounded-xl bg-zinc-950 hover:bg-zinc-800 disabled:opacity-60 text-white py-3 px-4 text-sm font-semibold transition-colors cursor-pointer"
                >
                  {signingIn ? 'Conectando con Google...' : 'Continuar con Google'}
                </button>
                {signInError && (
                  <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3 space-y-2 leading-relaxed">
                    <p>{signInError}</p>
                    <a
                      href="/dashboard"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-red-900 underline underline-offset-2"
                    >
                      <span>Abrir estudio en pestaña nueva</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  const shareUrl =
    profile && !fieldErrors.slug && typeof window !== 'undefined'
      ? `${window.location.origin}/${profile.slug}`
      : '';
  const sampleTemplate = SAMPLE_PORTFOLIOS[0];

  const inputClass = (hasFieldError: boolean, mono = false) =>
    `mt-1.5 w-full border rounded-lg px-3 py-2 text-sm text-zinc-950 bg-zinc-50/50 focus:bg-white focus:outline-none transition-colors ${
      mono ? 'font-mono ' : ''
    }${
      hasFieldError
        ? 'border-red-400 focus:border-red-600 bg-red-50/30'
        : 'border-zinc-200 focus:border-blue-700'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-950">
      {/* Studio Top Bar */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6 min-w-0">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0"
            >
              DB Academy
            </Link>
            <span className="hidden sm:inline text-xs font-mono text-zinc-500 truncate">
              Estudio de Portafolio · {user.email}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {profile?.is_public && shareUrl && (
              <a
                href={shareUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Ver público</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!profile ? (
          profileLoadError ? (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-sm text-red-700 space-y-3">
              <p className="font-medium">No se pudo cargar tu perfil.</p>
              <p>{profileLoadError}</p>
              <button type="button" onClick={() => setProfileReload((v) => v + 1)} className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-white text-sm font-medium hover:bg-red-800">Reintentar</button>
            </div>
          ) : (
            <div className="bg-white border border-zinc-200 rounded-2xl p-8 text-sm text-zinc-500 space-y-3">
              <p>{profileLoading ? 'Cargando datos del perfil...' : 'Preparando tu perfil...'}</p>
              <button type="button" onClick={() => setProfileReload((v) => v + 1)} className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50">Reintentar</button>
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            {/* Left Column: Portfolio Editor Form */}
            <form
              onSubmit={save}
              noValidate
              className="xl:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-7 space-y-5 xl:sticky xl:top-22"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200">
                <div>
                  <h1 className="font-display text-lg font-bold text-zinc-950">
                    Configuración del Perfil
                  </h1>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Validación en tiempo real activa sobre URL y contacto
                  </p>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {profile.is_public ? 'Público' : 'Borrador'}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 items-start">
                <div>
                  <label className="block text-xs font-medium text-zinc-700">
                    <span>Nombre completo</span>
                    <input
                      className={inputClass(Boolean(fieldErrors.full_name))}
                      value={profile.full_name}
                      onChange={(e) => updateProfile({ full_name: e.target.value })}
                      aria-invalid={Boolean(fieldErrors.full_name)}
                      placeholder="Ej. Camila Mendoza"
                    />
                  </label>
                  {fieldErrors.full_name && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600 leading-snug">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{fieldErrors.full_name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700">
                    <span>Slug (URL pública)</span>
                    <input
                      className={inputClass(Boolean(fieldErrors.slug), true)}
                      value={profile.slug}
                      onChange={(e) => updateProfile({ slug: e.target.value })}
                      aria-invalid={Boolean(fieldErrors.slug)}
                      placeholder="camila-mendoza"
                    />
                  </label>
                  {fieldErrors.slug ? (
                    <div className="mt-1.5 space-y-1">
                      <p className="flex items-start gap-1.5 text-xs text-red-600 leading-snug">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{fieldErrors.slug}</span>
                      </p>
                      {normalizedSlugSuggestion && (
                        <button
                          type="button"
                          onClick={() => updateProfile({ slug: normalizedSlugSuggestion })}
                          className="text-xs font-medium text-blue-700 hover:text-blue-900 underline underline-offset-2 cursor-pointer"
                        >
                          Usar formato válido: {normalizedSlugSuggestion}
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-emerald-700 font-mono truncate">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">/{profile.slug}</span>
                    </p>
                  )}
                </div>
              </div>

              <label className="block text-xs font-medium text-zinc-700">
                <span>Titular profesional</span>
                <input
                  className={inputClass(false)}
                  value={profile.headline || ''}
                  onChange={(e) => updateProfile({ headline: e.target.value })}
                  placeholder="Ingeniera de Datos & Arquitecta PostgreSQL"
                />
              </label>

              <label className="block text-xs font-medium text-zinc-700">
                <span>Biografía / Enfoque</span>
                <textarea
                  className={`${inputClass(false)} leading-relaxed`}
                  rows={4}
                  value={profile.bio || ''}
                  onChange={(e) => updateProfile({ bio: e.target.value })}
                  placeholder="Describe tu especialidad técnica, proyectos clave y logros..."
                />
              </label>

              <div className="grid sm:grid-cols-2 gap-4 items-start">
                <label className="block text-xs font-medium text-zinc-700">
                  <span>Ubicación</span>
                  <input
                    className={inputClass(false)}
                    value={profile.location || ''}
                    onChange={(e) => updateProfile({ location: e.target.value })}
                    placeholder="Santo Domingo, RD"
                  />
                </label>

                <div>
                  <label className="block text-xs font-medium text-zinc-700">
                    <span>Sitio web</span>
                    <input
                      type="url"
                      className={inputClass(Boolean(fieldErrors.website_url))}
                      value={profile.website_url || ''}
                      onChange={(e) => updateProfile({ website_url: e.target.value })}
                      aria-invalid={Boolean(fieldErrors.website_url)}
                      placeholder="https://tusitio.dev"
                    />
                  </label>
                  {fieldErrors.website_url && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600 leading-snug">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{fieldErrors.website_url}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 items-start">
                <div>
                  <label className="block text-xs font-medium text-zinc-700">
                    <span>Email público</span>
                    <input
                      type="email"
                      className={inputClass(Boolean(fieldErrors.email_public))}
                      value={profile.email_public || ''}
                      onChange={(e) => updateProfile({ email_public: e.target.value })}
                      aria-invalid={Boolean(fieldErrors.email_public)}
                      placeholder="contacto@tudominio.dev"
                    />
                  </label>
                  {fieldErrors.email_public && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600 leading-snug">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{fieldErrors.email_public}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700">
                    <span>Teléfono público</span>
                    <input
                      type="tel"
                      className={inputClass(Boolean(fieldErrors.phone_public), true)}
                      value={profile.phone_public || ''}
                      onChange={(e) => updateProfile({ phone_public: e.target.value })}
                      aria-invalid={Boolean(fieldErrors.phone_public)}
                      placeholder="+1 (809) 555-0100"
                    />
                  </label>
                  {fieldErrors.phone_public && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600 leading-snug">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{fieldErrors.phone_public}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 items-start">
                <div>
                  <label className="block text-xs font-medium text-zinc-700">
                    <span>Foto de perfil (URL https)</span>
                    <input
                      type="url"
                      className={inputClass(Boolean(fieldErrors.profile_image_url))}
                      value={profile.profile_image_url || ''}
                      onChange={(e) =>
                        updateProfile({
                          profile_image_url: e.target.value,
                          profile_image_source: e.target.value.trim() ? 'url' : 'none',
                        })
                      }
                      aria-invalid={Boolean(fieldErrors.profile_image_url)}
                      placeholder="https://..."
                    />
                  </label>
                  {fieldErrors.profile_image_url && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600 leading-snug">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{fieldErrors.profile_image_url}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700">
                    <span>Imagen de portada (URL https)</span>
                    <input
                      type="url"
                      className={inputClass(Boolean(fieldErrors.cover_image_url))}
                      value={profile.cover_image_url || ''}
                      onChange={(e) => updateProfile({ cover_image_url: e.target.value })}
                      aria-invalid={Boolean(fieldErrors.cover_image_url)}
                      placeholder="https://..."
                    />
                  </label>
                  {fieldErrors.cover_image_url && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600 leading-snug">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{fieldErrors.cover_image_url}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-200 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xs font-semibold text-zinc-900">
                      Habilidades técnicas (Stack)
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Añade, elimina o reordena tus etiquetas para la vista previa
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {skills.length}/{MAX_SKILLS}
                    </span>
                    {skillSyncState === 'saving' && (
                      <div className="text-[11px] text-zinc-400">Guardando...</div>
                    )}
                    {skillSyncState === 'saved' && (
                      <div className="text-[11px] text-emerald-700">Sincronizado</div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => {
                      setSkillInput(e.target.value);
                      if (skillError) setSkillError(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkills(skillInput);
                      }
                    }}
                    placeholder="Ej. PostgreSQL, TypeScript, Docker"
                    aria-label="Añadir habilidad técnica"
                    className="flex-1 min-w-0 border border-zinc-200 rounded-lg px-3 py-2 text-sm text-zinc-950 bg-zinc-50/50 focus:bg-white focus:border-blue-700 focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddSkills(skillInput)}
                    disabled={!skillInput.trim() || skills.length >= MAX_SKILLS}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Añadir</span>
                  </button>
                </div>

                {skillError && (
                  <p className="flex items-start gap-1.5 text-xs text-red-600 leading-snug">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{skillError}</span>
                  </p>
                )}

                {SUGGESTED_SKILLS.some(
                  (s) => !skills.some((existing) => existing.toLowerCase() === s.toLowerCase())
                ) &&
                  skills.length < MAX_SKILLS && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-zinc-500 mr-1">Sugeridas:</span>
                      {SUGGESTED_SKILLS.filter(
                        (s) => !skills.some((existing) => existing.toLowerCase() === s.toLowerCase())
                      )
                        .slice(0, 5)
                        .map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => handleAddSkills(suggestion)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-300 font-mono text-[11px] text-zinc-700 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3 text-zinc-400" aria-hidden="true" />
                            <span>{suggestion}</span>
                          </button>
                        ))}
                    </div>
                  )}

                {skills.length > 0 ? (
                  <ul
                    aria-label="Lista ordenada de habilidades técnicas"
                    className="divide-y divide-zinc-100 border border-zinc-200 rounded-xl overflow-hidden bg-zinc-50/40"
                  >
                    {skills.map((skill, idx) => (
                      <li
                        key={skill}
                        draggable
                        onDragStart={() => setDraggedSkillIdx(idx)}
                        onDragOver={(e) => {
                          e.preventDefault();
                          if (dragOverSkillIdx !== idx) setDragOverSkillIdx(idx);
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          if (draggedSkillIdx !== null) {
                            handleMoveSkill(draggedSkillIdx, idx);
                          }
                          setDraggedSkillIdx(null);
                          setDragOverSkillIdx(null);
                        }}
                        onDragEnd={() => {
                          setDraggedSkillIdx(null);
                          setDragOverSkillIdx(null);
                        }}
                        className={`flex items-center justify-between gap-2 px-3 py-2 text-xs transition-colors ${
                          dragOverSkillIdx === idx && draggedSkillIdx !== idx
                            ? 'bg-blue-50'
                            : 'bg-white hover:bg-zinc-50'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <GripVertical
                            className="w-3.5 h-3.5 text-zinc-400 shrink-0 cursor-grab active:cursor-grabbing"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[11px] tabular-nums text-zinc-400 w-5 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-mono text-xs font-medium text-zinc-900 truncate">
                            {skill}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleMoveSkill(idx, idx - 1)}
                            disabled={idx === 0}
                            aria-label={`Subir ${skill}`}
                            className="p-1 rounded text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveSkill(idx, idx + 1)}
                            disabled={idx === skills.length - 1}
                            aria-label={`Bajar ${skill}`}
                            className="p-1 rounded text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(idx)}
                            aria-label={`Eliminar ${skill}`}
                            className="p-1 rounded text-zinc-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-zinc-500 border border-dashed border-zinc-200 rounded-xl px-3.5 py-3 bg-zinc-50/40">
                    Aún no has agregado habilidades personalizadas. Añade etiquetas arriba para
                    mostrarlas en la sección Stack Técnico de tu vista previa.
                  </p>
                )}
              </div>

              <label className="flex items-center justify-between gap-3 py-3 px-3.5 border border-zinc-200 rounded-xl bg-zinc-50/60 cursor-pointer">
                <div>
                  <div className="text-sm font-medium text-zinc-900">
                    Hacer portafolio público
                  </div>
                  <div className="text-xs text-zinc-500">
                    {fieldErrors.slug
                      ? 'Corrige el formato del slug para definir tu ruta pública'
                      : `Visible en /${profile.slug}`}
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={profile.is_public}
                  onChange={(e) =>
                    updateProfile({
                      is_public: e.target.checked,
                      status: e.target.checked ? 'active' : 'draft',
                    })
                  }
                  className="w-4 h-4 accent-blue-700 cursor-pointer"
                />
              </label>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={saving || hasErrors}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{saving ? 'Guardando...' : 'Guardar cambios'}</span>
                </button>

                {hasErrors ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {errorCount === 1
                        ? '1 campo requiere corrección'
                        : `${errorCount} campos requieren corrección`}
                    </span>
                  </span>
                ) : (
                  msg && (
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        msg.type === 'ok' ? 'text-emerald-700' : 'text-red-600'
                      }`}
                    >
                      {msg.type === 'ok' && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                      <span>{msg.text}</span>
                    </span>
                  )
                )}
              </div>
            </form>

            {/* Right Column: Real-Time Portfolio Preview */}
            <div className="xl:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-zinc-200 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-700">
                  <Eye className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  <span>Vista previa en vivo del diseño público</span>
                </div>

                <button
                  type="button"
                  onClick={() => setIncludeSampleSections((prev) => !prev)}
                  className="text-xs font-medium text-zinc-600 hover:text-zinc-950 underline underline-offset-4 cursor-pointer"
                >
                  {includeSampleSections
                    ? 'Ver solo mis datos guardados'
                    : 'Previsualizar con proyectos y certificados de ejemplo'}
                </button>
              </div>

              <PortfolioView
                profile={profile}
                cohort={includeSampleSections ? sampleTemplate.cohort : undefined}
                specialty={profile.headline || undefined}
                projects={includeSampleSections ? sampleTemplate.projects : []}
                experiences={includeSampleSections ? sampleTemplate.experiences : []}
                certificates={includeSampleSections ? sampleTemplate.certificates : []}
                skills={
                  skills.length > 0
                    ? ([{ category: 'Habilidades Técnicas', items: skills }] satisfies PortfolioSkillGroup[])
                    : includeSampleSections
                      ? sampleTemplate.skills
                      : []
                }
                isPreview
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
