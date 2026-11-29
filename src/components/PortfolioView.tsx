'use client';

import React, { useEffect, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import {
  ArrowUpRight,
  Award,
  Check,
  ExternalLink,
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
  PORTFOLIO_ASSETS,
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
  isPreview = false,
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

  return (
    <article className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
      {/* Cover Header */}
      <div className="relative h-44 sm:h-56 w-full bg-zinc-900 overflow-hidden">
        {safeCoverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={safeCoverUrl}
            alt={`Portada de ${displayName}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <Image
            src={PORTFOLIO_ASSETS.coverStudio}
            alt={`Espacio editorial de ${displayName}`}
            fill
            priority={!isPreview}
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/65 via-zinc-950/15 to-transparent" />
      </div>

      {/* Identity Lockup */}
      <div className="px-6 sm:px-10 pb-8">
        <div className="relative -mt-12 sm:-mt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-7 border-b border-zinc-200">
          <div className="flex flex-col sm:flex-row sm:items-end gap-5">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-white bg-zinc-900 overflow-hidden shrink-0 shadow-xs">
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
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold tracking-tight text-white">
                  {initials}
                </div>
              )}
            </div>

            <div className="space-y-1.5 pt-1">
              {cohort && (
                <p className="font-mono text-xs text-zinc-500 tabular-nums">{cohort}</p>
              )}
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
                {displayName}
              </h1>
              {profile.headline && (
                <p className="text-base sm:text-lg font-medium text-zinc-700">
                  {profile.headline}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {safeWebsiteUrl && (
              <a
                href={safeWebsiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sitio web</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Enlace copiado</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Compartir perfil</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Contact & Location Inline Metadata (Zero-Pill) */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4 border-b border-zinc-100 text-xs sm:text-sm text-zinc-600">
          <span className="font-mono text-xs text-zinc-500">/{profile.slug}</span>
          {profile.location && (
            <>
              <span aria-hidden="true" className="text-zinc-300">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </>
          )}
          {profile.email_public && (
            <>
              <span aria-hidden="true" className="text-zinc-300">
                ·
              </span>
              <a
                href={`mailto:${profile.email_public}`}
                className="inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                <span>{profile.email_public}</span>
              </a>
            </>
          )}
          {profile.phone_public && (
            <>
              <span aria-hidden="true" className="text-zinc-300">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums">
                <Phone className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                <span>{profile.phone_public}</span>
              </span>
            </>
          )}
        </div>

        {/* 4-Column Structural Summary Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 border-b border-zinc-200">
          <div className="py-4 sm:pr-5">
            <div className="text-xs text-zinc-500">Especialidad</div>
            <div className="text-sm font-semibold text-zinc-900 mt-1 truncate">
              {specialty || profile.headline || 'Ingeniería de Datos'}
            </div>
          </div>
          <div className="py-4 sm:px-5">
            <div className="text-xs text-zinc-500">Disponibilidad</div>
            <div className="text-sm font-semibold text-zinc-900 mt-1 truncate">
              {availability || (profile.is_public ? 'Perfil público activo' : 'En edición')}
            </div>
          </div>
          <div className="py-4 sm:px-5">
            <div className="text-xs text-zinc-500">Proyectos publicados</div>
            <div className="font-mono text-sm font-semibold tabular-nums text-zinc-900 mt-1">
              {projects.length > 0 ? `${projects.length} casos de estudio` : 'Próximamente'}
            </div>
          </div>
          <div className="py-4 sm:pl-5">
            <div className="text-xs text-zinc-500">Certificaciones</div>
            <div className="font-mono text-sm font-semibold tabular-nums text-zinc-900 mt-1">
              {certificates.length > 0
                ? `${certificates.length} credenciales DB Academy`
                : 'En sincronización'}
            </div>
          </div>
        </div>

        {/* Bio / Editorial Monograph Section */}
        <section className="py-8 border-b border-zinc-200 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4">
            <h2 className="text-base font-semibold text-zinc-900">01. Perfil Profesional</h2>
            <p className="text-xs text-zinc-500 mt-1">Resumen de enfoque técnico y trayectoria</p>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[15px] leading-relaxed text-zinc-700 whitespace-pre-wrap max-w-prose">
              {profile.bio?.trim() ||
                'Este estudiante está completando su resumen profesional en DB Academy Portfolio.'}
            </p>
          </div>
        </section>

        {/* Projects Bento Grid */}
        {projects.length > 0 ? (
          <section className="py-8 border-b border-zinc-200 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-zinc-900">
                  02. Proyectos Destacados
                </h2>
                <p className="text-xs text-zinc-500 mt-1">
                  Selecciona cualquier proyecto para inspeccionar su arquitectura y resultados
                </p>
              </div>
              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                {projects.length} seleccionados
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {projects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className={`group text-left border border-zinc-200 rounded-2xl overflow-hidden bg-zinc-50/40 hover:bg-white hover:border-zinc-300 transition-colors cursor-pointer flex flex-col ${
                    proj.featured ? 'md:col-span-2' : ''
                  }`}
                >
                  {proj.image && (
                    <div
                      className={`relative w-full overflow-hidden bg-zinc-900 border-b border-zinc-200 ${
                        proj.featured ? 'h-56 sm:h-72' : 'h-44'
                      }`}
                    >
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3 text-xs text-zinc-500">
                        <span>
                          {proj.category} · <span className="font-mono tabular-nums">{proj.year}</span>
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-zinc-400 group-hover:text-blue-700 transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-zinc-950 group-hover:text-blue-700 transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed">{proj.summary}</p>
                    </div>

                    <div className="pt-3 border-t border-zinc-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-zinc-800 font-medium">{proj.metrics}</span>
                      <span className="font-mono text-zinc-500">
                        {proj.stack.join(' · ')}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section className="py-8 border-b border-zinc-200 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <h2 className="text-base font-semibold text-zinc-900">
                02. Proyectos &amp; Certificados
              </h2>
              <p className="text-xs text-zinc-500 mt-1">Módulos del portafolio</p>
            </div>
            <div className="lg:col-span-8 text-sm text-zinc-500 leading-relaxed">
              Las secciones detalladas de proyectos técnicos, experiencia laboral, educación y
              certificados verificados de DB Academy se sincronizarán automáticamente en este
              espacio editorial.
            </div>
          </section>
        )}

        {/* Experience & Certificates Split */}
        {(experiences.length > 0 || certificates.length > 0) && (
          <section className="py-8 border-b border-zinc-200 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {experiences.length > 0 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-base font-semibold text-zinc-900">
                    03. Experiencia Profesional
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">Roles y resultados medibles</p>
                </div>
                <div className="divide-y divide-zinc-200 border-t border-zinc-200">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="py-4 space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-zinc-950">{exp.role}</h3>
                        <span className="font-mono text-xs tabular-nums text-zinc-500">
                          {exp.period}
                        </span>
                      </div>
                      <div className="text-xs text-zinc-500">
                        {exp.company} · {exp.location}
                      </div>
                      <p className="text-sm text-zinc-600 leading-relaxed pt-1">{exp.impact}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {certificates.length > 0 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-base font-semibold text-zinc-900">
                    04. Certificados DB Academy
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">
                    Credenciales emitidas y verificables
                  </p>
                </div>
                <div className="divide-y divide-zinc-200 border-t border-zinc-200">
                  {certificates.map((cert, idx) => (
                    <div key={cert.id} className="py-4 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <Award className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
                          <span>
                            {String(idx + 1).padStart(2, '0')}. {cert.issuer} · {cert.track}
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-zinc-950">{cert.title}</h3>
                        <p className="font-mono text-xs text-zinc-500 tabular-nums">
                          ID {cert.credentialCode}
                        </p>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-zinc-500 shrink-0">
                        {cert.issuedAt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Technical Skills Matrix */}
        {skills.length > 0 && (
          <section className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <h2 className="text-base font-semibold text-zinc-900">05. Stack Técnico</h2>
              <p className="text-xs text-zinc-500 mt-1">
                Herramientas y tecnologías dominadas
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-zinc-100 border-t border-zinc-200">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2.5"
                >
                  <span className="text-xs font-medium text-zinc-500 shrink-0 w-44">
                    {group.category}
                  </span>
                  {group.category === 'Habilidades Técnicas' ? (
                    <div className="flex flex-wrap gap-2 flex-1">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center px-2.5 py-1 rounded-md border border-zinc-200 bg-zinc-50 font-mono text-xs text-zinc-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="font-mono text-xs sm:text-sm text-zinc-800 flex-1">
                      {group.items.join(' · ')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-zinc-200 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 sticky top-0 bg-white z-10">
              <div className="text-xs text-zinc-500">
                {selectedProject.category} ·{' '}
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar detalle del proyecto"
                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedProject.image && (
              <div className="relative h-56 sm:h-80 w-full bg-zinc-900 border-b border-zinc-200">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-2xl font-bold text-zinc-950">
                {selectedProject.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-zinc-200">
                <div>
                  <div className="text-xs font-medium text-zinc-500">Arquitectura</div>
                  <p className="text-sm text-zinc-800 mt-1 leading-relaxed">
                    {selectedProject.architecture}
                  </p>
                </div>
                <div>
                  <div className="text-xs font-medium text-zinc-500">Impacto Medido</div>
                  <p className="font-mono text-sm font-medium text-blue-700 mt-1">
                    {selectedProject.metrics}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-zinc-600">
                  {selectedProject.stack.join(' · ')}
                </span>

                <div className="flex items-center gap-3">
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap"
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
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
