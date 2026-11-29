import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_ASSETS } from '@/lib/portfolio/showcaseData';
import { LandingShowcase } from '@/components/LandingShowcase';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-950">
      {/* Top Bar Contract: 3 zones */}
      <header className="bg-white/95 backdrop-blur-xs border-b border-zinc-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0"
          >
            DB Academy
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#vista-previa"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Vista previa
            </a>
            <a
              href="#estructura"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Estructura
            </a>
            <a
              href="#egresados"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Egresados
            </a>
            <Link
              href="/dashboard"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Mi cuenta
            </Link>
          </nav>

          <div className="flex items-center shrink-0">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-zinc-950 hover:bg-zinc-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Ir a mi portafolio</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Split-Screen Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-5">
                <p className="font-serif italic text-base text-blue-700">
                  DB Academy · Portafolio de Ingeniería &amp; Datos
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.08] text-balance">
                  Tu carrera técnica, presentada con criterio editorial.
                </h1>
                <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
                  Centraliza tu perfil profesional, documenta proyectos de arquitectura de datos con
                  métricas reales y comparte tus certificados verificados de DB Academy bajo tu
                  propio enlace público.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Diseñar mi portafolio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#vista-previa"
                  className="text-sm font-medium text-zinc-700 hover:text-zinc-950 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  Explorar diseño en vivo
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] w-full rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-900">
                <Image
                  src={PORTFOLIO_ASSETS.projectData}
                  alt="Estación de trabajo mostrando esquemas de bases de datos y analítica"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/15 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-white">
                  <div>
                    <div className="font-mono text-xs text-zinc-300">
                      dbacademy.dev/camila-mendoza
                    </div>
                    <div className="font-display text-base font-semibold mt-0.5">
                      Arquitectura limpia, lectura inmediata
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-300 shrink-0">
                    Bento · Lightbox · SQL
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Structural Strip Below Hero Split */}
          <div
            id="estructura"
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-zinc-200 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-zinc-200"
          >
            <div className="p-5 sm:p-6">
              <div className="font-mono text-xs text-zinc-500">01 · IDENTIDAD</div>
              <div className="font-display text-base font-semibold text-zinc-950 mt-1.5">
                URL pública personalizada
              </div>
              <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                Comparte tu perfil en un enlace limpio listo para CV, LinkedIn y procesos técnicos.
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <div className="font-mono text-xs text-zinc-500">02 · PROYECTOS</div>
              <div className="font-display text-base font-semibold text-zinc-950 mt-1.5">
                Retícula Bento &amp; Lightbox
              </div>
              <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                Destaca arquitectura, métricas de latencia y repositorios sin saturar la lectura.
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <div className="font-mono text-xs text-zinc-500">03 · CREDENCIALES</div>
              <div className="font-display text-base font-semibold text-zinc-950 mt-1.5">
                Certificados DB Academy
              </div>
              <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                Listado cronológico con código de verificación y especialidad cursada.
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <div className="font-mono text-xs text-zinc-500">04 · ESTUDIO</div>
              <div className="font-display text-base font-semibold text-zinc-950 mt-1.5">
                Vista previa en vivo
              </div>
              <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                Edita tu titular, biografía y enlaces mientras observas el resultado al instante.
              </p>
            </div>
          </div>
        </section>

        <LandingShowcase />
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <span>DB Academy Portfolio · Plataforma oficial de perfiles profesionales</span>
          <div className="flex items-center gap-6">
            <a href="#vista-previa" className="hover:text-zinc-900 transition-colors">
              Vista previa
            </a>
            <a href="#egresados" className="hover:text-zinc-900 transition-colors">
              Egresados
            </a>
            <Link href="/dashboard" className="hover:text-zinc-900 transition-colors">
              Editor de portafolio
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
