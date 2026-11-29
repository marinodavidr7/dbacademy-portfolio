'use client';

import React, { useEffect, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Clock,
  ExternalLink,
  FolderOpen,
  Globe,
  Mail,
  MapPin,
  Phone,
  Share2,
  X,
} from 'lucide-react';
import type { PortfolioProfile } from '@/lib/portfolio/types';
import { isValidHttpUrl } from '@/lib/portfolio/validation';
import {
  type PortfolioCertificate,
  type PortfolioExperience,
  type PortfolioProject,
  type PortfolioSkillGroup,
} from '@/lib/portfolio/showcaseData';

interface PortfolioViewProps {
  profile: PortfolioProfile;
  cohort?: string;
  specialty?: string;
  availability?: string;
  projects?: PortfolioProject[];
  experiences?: PortfolioExperience[];
  certificates?: PortfolioCertificate[];
  skills?: PortfolioSkillGroup[];
  fallbackAvatar?: StaticImageData;
  isPreview?: boolean;
}

export function PortfolioView({
  profile,
  cohort,
  specialty,
  availability,
  projects = [],
  experiences = [],
  certificates = [],
  skills = [],
  fallbackAvatar,
  isPreview: _isPreview = false,
}: PortfolioViewProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const handleCopyLink = async () => {
    try {
      const url =
        typeof window !== 'undefined'
          ? `${window.location.origin}/${profile.slug}`
          : `/${profile.slug}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const initials =
    profile.full_name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || '?';

  const displayName = profile.full_name?.trim() || profile.slug || 'Estudiante DB Academy';
  const safeCoverUrl =
    profile.cover_image_url && isValidHttpUrl(profile.cover_image_url, true)
      ? profile.cover_image_url.trim()
      : null;
  const safeAvatarUrl =
    profile.profile_image_url && isValidHttpUrl(profile.profile_image_url, true)
      ? profile.profile_image_url.trim()
      : null;
  const safeWebsiteUrl =
    profile.website_url && isValidHttpUrl(profile.website_url, false)
      ? profile.website_url.trim()
      : null;

  const highlightSkills = skills
    .flatMap((group) => group.items)
    .filter(Boolean)
    .slice(0, 6);

  const stats = [
    {
      icon: Briefcase,
      label: 'Especialidad',
      value: specialty || profile.headline || 'Ingeniería de Datos',
      valueClass: 'text-sm sm:text-base font-semibold text-slate-900 leading-snug',
    },
    {
      icon: Clock,
      label: 'Disponibilidad',
      value: availability || (profile.is_public ? 'Perfil público activo' : 'En edición'),
      valueClass: 'text-sm sm:text-base font-semibold text-slate-900 leading-snug',
    },
    {
      icon: FolderOpen,
      label: 'Proyectos publicados',
      value: projects.length > 0 ? String(projects.length) : '0',
      detail: projects.length > 0 ? 'casos de estudio' : 'próximamente',
      valueClass: 'font-mono text-3xl font-bold tracking-tight text-slate-950',
      detailClass: 'text-xs text-slate-500 mt-1',
    },
    {
      icon: Award,
      label: 'Certificaciones',
      value: certificates.length > 0 ? String(certificates.length) : '0',
      detail: certificates.length > 0 ? 'credenciales DB Academy' : 'en sincronización',
      valueClass: 'font-mono text-3xl font-bold tracking-tight text-slate-950',
      detailClass: 'text-xs text-slate-500 mt-1',
    },
  ];

  return (
    <article className="bg-white border border-zinc-200/80 rounded-2xl overflow-hidden">
      {/* Banner */}
      <div className="relative h-[190px] sm:h-[200px] w-full overflow-hidden bg-[#0B1B3A]">
        {safeCoverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={safeCoverUrl}
            alt={`Portada de ${displayName}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,#1E3A8A_0%,#0B1B3A_55%,#07122A_100%)]" />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-[0.10]"
              viewBox="0 0 800 200"
              preserveAspectRatio="none"
            >
              <g stroke="white" strokeWidth="1" fill="none">
                <rect x="40" y="30" width="110" height="44" rx="6" />
                <rect x="220" y="110" width="120" height="44" rx="6" />
                <rect x="430" y="40" width="120" height="44" rx="6" />
                <rect x="620" y="120" width="120" height="44" rx="6" />
                <path d="M150 52 L220 132 M340 132 L430 62 M550 62 L620 142 M280 110 L280 74 M490 84 L490 120" />
                <circle cx="280" cy="74" r="3" fill="white" />
                <circle cx="490" cy="120" r="3" fill="white" />
              </g>
            </svg>
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="absolute -bottom-20 left-10 w-56 h-56 rounded-full bg-cyan-400/10 blur-3xl" />
          </>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07122A]/35 via-transparent to-transparent" />

        {cohort && (
          <div className="absolute top-4 right-4 sm:top-5 sm:right-6">
            <span className="inline-flex items-center rounded-full border border-white/30 bg-white/15 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.04em] text-white backdrop-blur-md shadow-sm">
              {cohort}
            </span>
          </div>
        )}
      </div>

      {/* Identity */}
      <div className="px-6 sm:px-10 pb-8">
        <div className="relative -mt-16 sm:-mt-[72px] flex flex-col gap-6 pb-8 border-b border-zinc-200">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-5 min-w-0">
              <div className="relative w-[112px] h-[112px] sm:w-[120px] sm:h-[120px] rounded-[28px] border-4 border-white bg-slate-900 overflow-hidden shrink-0 shadow-[0_12px_30px_-10px_rgba(15,23,42,0.45)]">
                {safeAvatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={safeAvatarUrl}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : fallbackAvatar ? (
                  <Image
                    src={fallbackAvatar}
                    alt={displayName}
                    fill
                    sizes="120px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-display text-3xl font-bold tracking-tight text-white bg-gradient-to-br from-slate-700 to-slate-900">
                    {initials}
                  </div>
                )}
              </div>

              <div className="space-y-2 pb-1 min-w-0">
                <p className="font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                  /{profile.slug}
                </p>
                <h1 className="font-display text-[32px] sm:text-[40px] font-bold tracking-tight text-slate-950 text-balance leading-[1.05]">
                  {displayName}
                </h1>
                {profile.headline && (
                  <p className="text-[17px] sm:text-[18px] leading-snug font-medium text-slate-600 max-w-2xl">
                    {profile.headline}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center justify-center gap-2 min-w-[156px] px-4 py-2.5 text-sm font-semibold text-[var(--ink-900)] bg-[var(--gold)] hover:brightness-95 hover:shadow-[0_8px_24px_rgba(242,193,78,0.35)] rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Enlace copiado</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>Compartir perfil</span>
                  </>
                )}
              </button>
              {safeWebsiteUrl && (
                <a
                  href={safeWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-w-[156px] px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>Sitio web</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Contact chips */}
          <div className="flex flex-wrap items-center gap-2.5">
            {profile.location && (
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-slate-50 border border-slate-200 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            )}
            {profile.email_public && (
              <a
                href={`mailto:${profile.email_public}`}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-slate-50 border border-slate-200 text-sm text-slate-700 hover:text-[var(--gold-deep)] hover:border-[var(--gold)]/30 hover:bg-[var(--gold)]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
              >
                <Mail className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span className="break-all sm:break-normal">{profile.email_public}</span>
              </a>
            )}
            {profile.phone_public && (
              <a
                href={`tel:${profile.phone_public.replace(/[^\d+]/g, '')}`}
                title={profile.phone_public}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-slate-50 border border-slate-200 text-sm text-slate-600 hover:text-[var(--gold-deep)] hover:border-[var(--gold)]/30 hover:bg-[var(--gold)]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
              >
                <Phone className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums">{profile.phone_public}</span>
              </a>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 py-8 border-b border-zinc-200">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-5"
              >
                <div className="flex items-center gap-2 text-slate-500">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span className="text-xs font-medium">{stat.label}</span>
                </div>
                <div className="mt-3">
                  <div className={stat.valueClass}>{stat.value}</div>
                  {'detail' in stat && stat.detail ? (
                    <div className={stat.detailClass}>{stat.detail}</div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bio */}
        <section className="py-10 border-b border-zinc-200 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">01</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
              Perfil Profesional
            </h2>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              Resumen de enfoque técnico y trayectoria
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[15px] sm:text-base leading-[1.7] text-slate-600 max-w-3xl">
              {profile.bio?.trim() ||
                'Este estudiante está completando su resumen profesional en DB Academy Portfolio.'}
            </p>
            {highlightSkills.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {highlightSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Projects */}
        {projects.length > 0 ? (
          <section className="py-10 border-b border-zinc-200 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">02</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
                  Proyectos Destacados
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  Selecciona cualquier proyecto para inspeccionar su arquitectura y resultados
                </p>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {projects.length} seleccionados
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {projects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className={`group text-left border border-slate-200 rounded-2xl overflow-hidden bg-[#F8FAFC]/60 hover:bg-white hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-200 cursor-pointer flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 ${
                    proj.featured ? 'md:col-span-2' : ''
                  }`}
                >
                  {proj.image && (
                    <div
                      className={`relative w-full overflow-hidden bg-slate-900 border-b border-slate-200 ${
                        proj.featured ? 'h-56 sm:h-72' : 'h-44'
                      }`}
                    >
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        sizes={proj.featured ? '(max-width: 768px) 100vw, 100vw' : '(max-width: 768px) 100vw, 50vw'}
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                        <span>
                          {proj.category} · <span className="font-mono tabular-nums">{proj.year}</span>
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-slate-400 group-hover:text-[var(--gold-deep)] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-slate-950 group-hover:text-[var(--gold-deep)] transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{proj.summary}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-slate-800 font-medium">{proj.metrics}</span>
                      <span className="font-mono text-slate-500">{proj.stack.join(' · ')}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section className="py-10 border-b border-zinc-200 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">02</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
                Proyectos &amp; Certificados
              </h2>
              <p className="text-sm text-slate-500 mt-2">Módulos del portafolio</p>
            </div>
            <div className="lg:col-span-8 text-sm text-slate-500 leading-relaxed">
              Las secciones detalladas de proyectos técnicos, experiencia laboral, educación y
              certificados verificados de DB Academy se sincronizarán automáticamente en este espacio.
            </div>
          </section>
        )}

        {/* Experience & Certificates */}
        {(experiences.length > 0 || certificates.length > 0) && (
          <section className="py-10 border-b border-zinc-200 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {experiences.length > 0 && (
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">03</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
                    Experiencia Profesional
                  </h2>
                  <p className="text-sm text-slate-500 mt-2">Roles y resultados medibles</p>
                </div>
                <div className="divide-y divide-slate-200 border-t border-slate-200">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="py-4 space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-950">{exp.role}</h3>
                        <span className="font-mono text-xs tabular-nums text-slate-500">{exp.period}</span>
                      </div>
                      <div className="text-xs text-slate-500">
                        {exp.company} · {exp.location}
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed pt-1">{exp.impact}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {certificates.length > 0 && (
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">04</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
                    Certificados DB Academy
                  </h2>
                  <p className="text-sm text-slate-500 mt-2">Credenciales emitidas y verificables</p>
                </div>
                <div className="divide-y divide-slate-200 border-t border-slate-200">
                  {certificates.map((cert, idx) => (
                    <div key={cert.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Award className="w-3.5 h-3.5 text-[var(--gold-deep)] shrink-0" aria-hidden="true" />
                          <span>
                            {String(idx + 1).padStart(2, '0')}. {cert.issuer} · {cert.track}
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-slate-950">{cert.title}</h3>
                        <p className="font-mono text-xs text-slate-500 tabular-nums">ID {cert.credentialCode}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 sm:flex-col sm:items-end sm:gap-2">
                        <span className="font-mono text-xs tabular-nums text-slate-500">{cert.issuedAt}</span>
                        {cert.verificationUrl ? (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--gold-deep)] bg-[var(--gold)]/10 hover:bg-[var(--gold)]/20 border border-[var(--gold)]/30 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
                          >
                            <span>Ver certificado</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">05</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">Stack Técnico</h2>
              <p className="text-sm text-slate-500 mt-2">Herramientas y tecnologías dominadas</p>
            </div>
            <div className="lg:col-span-8 divide-y divide-slate-100 border-t border-slate-200">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3"
                >
                  <span className="text-xs font-medium text-slate-500 shrink-0 w-44">
                    {group.category}
                  </span>
                  {group.category === 'Habilidades Técnicas' ? (
                    <div className="flex flex-wrap gap-2 flex-1">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center px-2.5 py-1 rounded-md border border-slate-200 bg-[#F8FAFC] font-mono text-xs text-slate-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="font-mono text-xs sm:text-sm text-slate-700 flex-1 leading-relaxed">
                      {group.items.join(' · ')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Project Lightbox */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 sticky top-0 bg-white z-10">
              <div className="text-xs text-slate-500">
                {selectedProject.category} ·{' '}
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar detalle del proyecto"
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedProject.image && (
              <div className="relative h-56 sm:h-80 w-full bg-slate-900 border-b border-slate-200">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-2xl font-bold text-slate-950">
                {selectedProject.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-200">
                <div>
                  <div className="text-xs font-medium text-slate-500">Arquitectura</div>
                  <p className="text-sm text-slate-800 mt-1 leading-relaxed">
                    {selectedProject.architecture}
                  </p>
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500">Impacto Medido</div>
                  <p className="font-mono text-sm font-medium text-[var(--gold-deep)] mt-1">
                    {selectedProject.metrics}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-slate-600">
                  {selectedProject.stack.join(' · ')}
                </span>

                <div className="flex items-center gap-3">
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
                    >
                      <span>Repositorio</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[var(--ink-900)] bg-[var(--gold)] hover:brightness-95 hover:shadow-[0_8px_24px_rgba(242,193,78,0.35)] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
                    >
                      <span>Demo en vivo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
