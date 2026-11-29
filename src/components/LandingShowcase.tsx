'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_ASSETS,
  SAMPLE_PORTFOLIOS,
  type ExtendedPortfolioData,
} from '@/lib/portfolio/showcaseData';
import { PortfolioView } from './PortfolioView';

export function LandingShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProfile, setModalProfile] = useState<ExtendedPortfolioData | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const activeData = SAMPLE_PORTFOLIOS[activeIndex];

  useEffect(() => {
    if (!modalProfile) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalProfile(null);
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalProfile]);

  return (
    <>
      <section id="vista-previa" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 bg-[var(--paper-2)] border-y border-[var(--line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-deep)]" aria-hidden="true" />
                Vista previa en vivo
              </span>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3vw+0.8rem,3rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[var(--text)]">
                Un formato que hace visible <span className="text-[var(--gold-deep)]">tu trabajo.</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-[1.7] text-[var(--muted)]">
                Explora cómo se ve un portafolio DB Academy: perfil claro, proyectos con contexto técnico y credenciales verificables.
              </p>
            </div>

            <div role="group" aria-label="Seleccionar perfil de muestra" className="inline-flex self-start rounded-full border border-[var(--line)] bg-white p-1 shadow-sm">
              {SAMPLE_PORTFOLIOS.map((item, idx) => (
                <button
                  key={item.profile.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 ${
                    activeIndex === idx
                      ? 'bg-[var(--ink-900)] text-white'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {item.profile.full_name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={activeData.profile.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 sm:mt-12"
          >
            <div className="rounded-[24px] shadow-[0_20px_60px_rgba(15,30,36,0.08)]">
              <PortfolioView
                profile={activeData.profile}
                cohort={activeData.cohort}
                specialty={activeData.specialty}
                availability={activeData.availability}
                projects={activeData.projects}
                experiences={activeData.experiences}
                certificates={activeData.certificates}
                skills={activeData.skills}
                fallbackAvatar={activeIndex === 0 ? PORTFOLIO_ASSETS.avatarStudent : undefined}
                isPreview
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="egresados" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 bg-[var(--paper)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-deep)]" aria-hidden="true" />
                Comunidad
              </span>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3vw+0.8rem,3rem)] font-extrabold tracking-[-0.02em] text-[var(--text)]">
                Egresados con perfiles que <span className="text-[var(--gold-deep)]">inspiran confianza.</span>
              </h2>
            </div>
            <div className="inline-flex items-center rounded-full border border-[var(--line)] bg-white px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-[var(--muted)]">
              Grupo 2026 · 3 perfiles
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_PORTFOLIOS.map((item, idx) => {
              const initials = item.profile.full_name.split(/\s+/).slice(0, 2).map((p) => p[0]).join('');
              return (
                <button
                  key={item.profile.id}
                  type="button"
                  onClick={() => setModalProfile(item)}
                  className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--line)] bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(15,30,36,0.08)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper-2)] shrink-0">
                        {idx === 0 ? (
                          <Image src={PORTFOLIO_ASSETS.avatarStudent} alt={item.profile.full_name} fill sizes="64px" className="object-cover" />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold text-[var(--ink-900)]">{initials}</div>
                        )}
                      </div>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors group-hover:border-[var(--gold)] group-hover:text-[var(--gold-deep)]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-6 font-mono text-[11px] tracking-[0.12em] text-[var(--gold-deep)] uppercase">{item.specialty}</p>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--text)]">{item.profile.full_name}</h3>
                    <p className="mt-1 text-sm font-medium text-[var(--muted)]">{item.profile.headline}</p>
                    <p className="mt-4 text-sm leading-[1.7] text-[var(--muted)] line-clamp-3">{item.profile.bio}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4 text-xs text-[var(--muted)]">
                    <span className="font-mono tabular-nums">{item.certificates.length} certificados</span>
                    <span>{item.profile.location}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {modalProfile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Perfil de ${modalProfile.profile.full_name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--ink-900)]/70 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setModalProfile(null)}
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[24px] outline-none shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setModalProfile(null)}
              aria-label="Cerrar vista de perfil"
              className="sticky top-4 left-[calc(100%-3.5rem)] z-20 mb-[-2.75rem] mr-4 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-white/95 text-[var(--text)] shadow-sm backdrop-blur transition-colors hover:bg-[var(--paper-2)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
            >
              <X className="h-5 w-5" />
            </button>
            <PortfolioView
              profile={modalProfile.profile}
              cohort={modalProfile.cohort}
              specialty={modalProfile.specialty}
              availability={modalProfile.availability}
              projects={modalProfile.projects}
              experiences={modalProfile.experiences}
              certificates={modalProfile.certificates}
              skills={modalProfile.skills}
              fallbackAvatar={modalProfile.profile.slug === 'camila-mendoza' ? PORTFOLIO_ASSETS.avatarStudent : undefined}
              isPreview
            />
          </div>
        </div>
      )}
    </>
  );
}