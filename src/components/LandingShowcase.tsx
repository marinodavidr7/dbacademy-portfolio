'use client';

import React, { useState } from 'react';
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

  const activeData = SAMPLE_PORTFOLIOS[activeIndex];

  return (
    <>
      {/* Subtle Marquee Section Divider */}
      <div className="border-y border-zinc-200 bg-white overflow-hidden py-3 select-none">
        <div className="flex whitespace-nowrap animate-marquee text-xs font-mono text-zinc-500">
          <span className="mx-6">
            portafolios públicos · casos de arquitectura · certificados db academy · perfiles de
            ingeniería · datos &amp; backend
          </span>
          <span className="mx-6">
            portafolios públicos · casos de arquitectura · certificados db academy · perfiles de
            ingeniería · datos &amp; backend
          </span>
          <span className="mx-6">
            portafolios públicos · casos de arquitectura · certificados db academy · perfiles de
            ingeniería · datos &amp; backend
          </span>
        </div>
      </div>

      {/* Interactive Live Portfolio Design Showcase */}
      <section id="vista-previa" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-serif italic text-sm text-blue-700">
              Diseño de Portafolio Público
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
              Una estructura editorial pensada para reclutadores y líderes técnicos
            </h2>
            <p className="text-sm sm:text-base text-zinc-600">
              Cada estudiante cuenta con una URL pública limpia, casos de estudio interactivos con
              arquitectura técnica y credenciales verificadas de DB Academy.
            </p>
          </div>

          <div
            role="group"
            aria-label="Seleccionar perfil de muestra"
            className="inline-flex items-center p-1 bg-zinc-200/70 rounded-xl self-start md:self-auto"
          >
            {SAMPLE_PORTFOLIOS.map((item, idx) => (
              <button
                key={item.profile.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeIndex === idx
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {item.profile.full_name}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeData.profile.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <PortfolioView
            profile={activeData.profile}
            cohort={activeData.cohort}
            specialty={activeData.specialty}
            availability={activeData.availability}
            projects={activeData.projects}
            experiences={activeData.experiences}
            certificates={activeData.certificates}
            skills={activeData.skills}
            fallbackAvatar={
              activeIndex === 0 ? PORTFOLIO_ASSETS.avatarStudent : undefined
            }
            isPreview
          />
        </motion.div>
      </section>

      {/* 3-in-a-Row Alumni Directory */}
      <section
        id="egresados"
        className="border-t border-zinc-200 bg-white py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                Directorio de Egresados Destacados
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Explora perfiles completos con sus proyectos, matrícula y especialidades
              </p>
            </div>
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              3 perfiles destacados · Cohorte 2026
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_PORTFOLIOS.map((item, idx) => {
              const initials = item.profile.full_name
                .split(/\s+/)
                .slice(0, 2)
                .map((p) => p[0])
                .join('');

              return (
                <button
                  key={item.profile.id}
                  type="button"
                  onClick={() => setModalProfile(item)}
                  className="group text-left bg-zinc-50/60 hover:bg-white border border-zinc-200 hover:border-zinc-300 rounded-2xl p-6 transition-colors flex flex-col justify-between gap-5 cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-200 shrink-0">
                        {idx === 0 ? (
                          <Image
                            src={PORTFOLIO_ASSETS.avatarStudent}
                            alt={item.profile.full_name}
                            fill
                            referrerPolicy="no-referrer"
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-display text-xl font-bold text-white">
                            {initials}
                          </div>
                        )}
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-zinc-400 group-hover:text-blue-700 transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="font-mono text-xs text-zinc-500 tabular-nums">
                        {item.cohort}
                      </div>
                      <h3 className="font-display text-lg font-bold text-zinc-950 group-hover:text-blue-700 transition-colors">
                        {item.profile.full_name}
                      </h3>
                      <p className="text-sm font-medium text-zinc-700">
                        {item.profile.headline}
                      </p>
                    </div>

                    <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3">
                      {item.profile.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-200/80 text-xs text-zinc-500 font-mono tabular-nums">
                    {item.specialty} · {item.certificates.length} cert. · {item.profile.location}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal Profile Expansion */}
      {modalProfile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Perfil de ${modalProfile.profile.full_name}`}
          className="fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setModalProfile(null)}
        >
          <div
            className="max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalProfile(null)}
              aria-label="Cerrar vista de perfil"
              className="fixed sm:absolute top-4 right-4 z-20 p-2 rounded-full bg-white/95 text-zinc-900 border border-zinc-200 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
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
              fallbackAvatar={
                modalProfile.profile.slug === 'camila-mendoza'
                  ? PORTFOLIO_ASSETS.avatarStudent
                  : undefined
              }
              isPreview
            />
          </div>
        </div>
      )}
    </>
  );
}
