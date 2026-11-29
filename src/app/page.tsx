import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_ASSETS } from '@/lib/portfolio/showcaseData';
import { LandingShowcase } from '@/components/LandingShowcase';

const STRUCTURE_ITEMS = [
  {
    index: '01',
    title: 'URL pública personalizada',
    description: 'Un enlace limpio para compartir en CV, LinkedIn y procesos técnicos.',
  },
  {
    index: '02',
    title: 'Casos con impacto real',
    description: 'Arquitectura, métricas y decisiones técnicas en un formato escaneable.',
  },
  {
    index: '03',
    title: 'Certificados verificados',
    description: 'Credenciales DB Academy con contexto, especialidad y validación.',
  },
  {
    index: '04',
    title: 'Vista previa en vivo',
    description: 'Edita tu perfil y visualiza el resultado antes de publicar.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)] text-[var(--text)]">
      <div className="px-4 pt-4 sm:px-6 sm:pt-6">
        <header className="mx-auto max-w-[1400px] rounded-[28px] bg-[var(--ink-900)] text-white border border-[var(--line-dark)]">
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--gold)]/50 font-display text-sm font-bold text-[var(--gold)]">
                DB
              </span>
              <div className="leading-none">
                <div className="font-display text-lg font-bold tracking-tight">DB Academy</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[var(--muted-dark)]">
                  Portfolio Platform
                </div>
              </div>
            </Link>

            <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7 text-sm text-[var(--muted-dark)]">
              {[
                { href: '#estructura', label: 'Estructura' },
                { href: '#vista-previa', label: 'Vista previa' },
                { href: '#egresados', label: 'Egresados' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-white rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-bold text-[var(--ink-900)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(242,193,78,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
            >
              <span>Crear portafolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </header>
      </div>

      <main className="flex-1">
        <section className="px-4 pt-4 sm:px-6 sm:pt-6">
          <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-[var(--ink-900)] text-white border border-[var(--line-dark)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line-dark)] bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-dark)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" aria-hidden="true" />
                  Plataforma DB Academy
                </span>

                <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,5vw+1rem,4.75rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-balance">
                  Tu talento técnico,{' '}
                  <span className="text-[var(--gold)]">con presencia profesional.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base sm:text-lg leading-[1.7] text-[var(--muted-dark)]">
                  Construye un portafolio público que comunique tu perfil, proyectos y credenciales
                  con claridad editorial. Diseñado para estudiantes y egresados de ingeniería y datos.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--ink-900)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(242,193,78,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
                  >
                    <span>Diseñar mi portafolio</span>
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--ink-900)] text-[var(--gold)]">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                  <a
                    href="#vista-previa"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
                  >
                    <span>Ver ejemplos reales</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[var(--line-dark)]">
                  {[
                    { value: '3+', label: 'Perfiles de muestra' },
                    { value: '100%', label: 'Credenciales verificables' },
                    { value: '1 link', label: 'Presencia pública' },
                    { value: 'DBA', label: 'Comunidad técnica' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">{stat.value}</div>
                      <div className="mt-1 text-sm text-[var(--muted-dark)]">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="absolute inset-0 -m-6 rounded-full bg-[radial-gradient(circle_at_50%_45%,var(--halo),transparent_68%)] opacity-70 blur-2xl" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-[28px] border border-[var(--line-dark)] bg-[var(--ink-800)] shadow-2xl">
                  <div className="flex items-center gap-2 border-b border-[var(--line-dark)] px-4 py-3 text-[11px] text-[var(--muted-dark)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--gold)]/70" />
                    dbacademy.dev/camila-mendoza
                  </div>
                  <div className="relative aspect-[4/4.5] w-full">
                    <Image
                      src={PORTFOLIO_ASSETS.projectData}
                      alt="Vista previa de portafolio técnico"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink-900)] via-transparent to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-6">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--gold)] font-semibold">Portafolio destacado</p>
                      <p className="mt-2 font-display text-2xl font-bold text-white">Arquitectura clara. Impacto visible.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="estructura" className="px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-[1200px]">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-deep)]" aria-hidden="true" />
                Estructura
              </span>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3vw+0.8rem,3rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[var(--text)]">
                Todo lo que un portafolio técnico <span className="text-[var(--gold-deep)]">necesita.</span>
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[var(--muted)] max-w-xl">
                Una presentación clara para que reclutadores y líderes técnicos entiendan tu valor en segundos.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STRUCTURE_ITEMS.map((item) => (
                <div key={item.index} className="rounded-[20px] border border-[var(--line)] bg-white p-6 shadow-[0_1px_2px_rgba(15,30,36,0.04),0_12px_32px_rgba(15,30,36,0.04)]">
                  <div className="font-mono text-xs tracking-[0.12em] text-[var(--gold-deep)]">{item.index}</div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--text)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-[1.7] text-[var(--muted)]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <LandingShowcase />

        <section className="px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="mx-auto max-w-[1400px] rounded-[32px] bg-[var(--ink-900)] text-white border border-[var(--line-dark)] px-6 py-14 sm:px-10 sm:py-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-dark)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Listo para publicar
            </span>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3vw+0.8rem,3rem)] font-extrabold tracking-[-0.02em]">
              Convierte tu experiencia en un <span className="text-[var(--gold)]">portafolio memorable.</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base leading-[1.7] text-[var(--muted-dark)]">
              Crea tu perfil, muestra tus proyectos y comparte un enlace profesional con reclutadores y equipos técnicos.
            </p>
            <div className="mt-8">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-3.5 text-sm font-bold text-[var(--ink-900)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(242,193,78,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
              >
                Empezar ahora
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-4 pb-6 sm:px-6">
        <div className="mx-auto max-w-[1400px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-2 py-4 text-sm text-[var(--muted)]">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--line)] font-display text-xs font-bold text-[var(--gold-deep)]">DB</span>
            <span>DB Academy Portfolio</span>
          </div>
          <div className="flex gap-6">
            <a href="#estructura" className="hover:text-[var(--text)] transition-colors">Estructura</a>
            <a href="#vista-previa" className="hover:text-[var(--text)] transition-colors">Vista previa</a>
            <a href="#egresados" className="hover:text-[var(--text)] transition-colors">Egresados</a>
          </div>
        </div>
      </footer>
    </div>
  );
}