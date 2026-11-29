import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers,
  Rocket,
  Search,
} from 'lucide-react';
import { LandingFAQ } from '@/components/LandingFAQ';
import { Reveal } from '@/components/Reveal';
import {
  LANDING_METRICS,
  LANDING_OWNER,
  LANDING_PROCESS,
  LANDING_PROJECTS,
  LANDING_TOOLS,
} from '@/lib/portfolio/landingData';

const PROCESS_ICONS = [Search, Compass, Layers, Rocket];

export default function Home() {
  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#proceso', label: 'Proceso' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#faq', label: 'FAQs' },
  ];

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--text)]">
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          aria-label="Navegación principal"
          className="sticky top-4 z-40 mx-auto max-w-[1400px] rounded-full border border-[var(--line-dark)] bg-[rgba(10,31,38,.78)] px-4 py-2.5 text-white backdrop-blur-[14px] sm:px-5"
        >
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-[10px] border border-[var(--gold)] font-display text-sm font-extrabold text-[var(--gold)]">
                {LANDING_OWNER.monogram}
              </span>
              <div className="leading-tight">
                <div className="font-display text-sm font-extrabold tracking-tight sm:text-base">{LANDING_OWNER.name}</div>
                <div className="text-[10px] text-[var(--muted-dark)] sm:text-[11px]">{LANDING_OWNER.role}</div>
              </div>
            </Link>

            <div className="hidden items-center gap-1 rounded-full border border-[var(--line-dark)] bg-white/5 p-1 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm text-[var(--muted-dark)] transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-bold text-[var(--ink-900)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(242,193,78,.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
            >
              Trabajemos juntos
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--ink-900)] text-[var(--gold)]" aria-hidden="true">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </nav>
      </div>

      <main>
        <section className="px-4 pt-4 sm:px-6 sm:pt-6" aria-labelledby="hero-title">
          <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[32px] border border-[var(--line-dark)] bg-[var(--ink-900)] text-white">
            <div className="grid items-center gap-12 px-6 py-14 sm:px-10 sm:py-16 lg:grid-cols-12 lg:px-14 lg:py-20">
              <Reveal className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-dark)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" aria-hidden="true" />
                  {LANDING_OWNER.role}
                </span>
                <h1
                  id="hero-title"
                  className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,5vw+1rem,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-balance"
                >
                  Portafolios técnicos que <span className="text-[var(--gold)]">inspiran confianza.</span>
                </h1>
                <p className="mt-6 max-w-[52ch] text-base leading-[1.7] text-[var(--muted-dark)] sm:text-lg">
                  Una plataforma editorial para estudiantes y egresados de DB Academy: presenta proyectos, experiencia y credenciales verificables en un solo enlace público.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#proyectos"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--ink-900)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(242,193,78,.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
                  >
                    Ver mi trabajo
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--ink-900)] text-[var(--gold)]" aria-hidden="true">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
                  >
                    Contactar / Crear perfil
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--line-dark)] pt-8 sm:grid-cols-4">
                  {LANDING_METRICS.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-display text-3xl font-extrabold leading-none text-white">{metric.value}</div>
                      <div className="mt-2 text-sm leading-snug text-[var(--muted-dark)]">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal className="lg:col-span-5" delay={120}>
                <div className="relative mx-auto max-w-[440px]">
                  <div
                    className="absolute inset-0 -m-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,var(--halo),transparent_68%)] opacity-80 blur-xl"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-[var(--line-dark)] bg-[linear-gradient(160deg,var(--ink-700),var(--ink-800))]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(28,111,122,.35),transparent_58%)]" aria-hidden="true" />
                    <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(to_bottom,rgba(255,255,255,.06),transparent)]" aria-hidden="true" />
                    <div className="relative flex h-full flex-col items-center justify-center p-8 text-center">
                      <div className="grid h-32 w-32 place-items-center rounded-[32px] border border-[rgba(242,193,78,.45)] bg-[rgba(10,31,38,.35)] font-display text-5xl font-extrabold text-[var(--gold)] shadow-[0_0_0_1px_rgba(255,255,255,.04)]">
                        {LANDING_OWNER.monogram}
                      </div>
                      <p className="mt-8 font-display text-2xl font-bold tracking-tight text-white">{LANDING_OWNER.name}</p>
                      <p className="mt-2 max-w-[24ch] text-sm leading-[1.6] text-[var(--muted-dark)]">{LANDING_OWNER.role}</p>
                      <div className="mt-8 h-px w-16 bg-[rgba(242,193,78,.55)]" aria-hidden="true" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--ink-900)] via-[rgba(10,31,38,.45)] to-transparent p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--gold)]">Plataforma</p>
                      <p className="mt-2 font-display text-xl font-bold text-white">Identidad técnica con criterio editorial.</p>
                    </div>
                  </div>

                  <div className="absolute -bottom-5 -left-2 right-2 rounded-[18px] border border-[var(--line-dark)] bg-[rgba(16,43,52,.92)] p-4 backdrop-blur-[10px] sm:-left-6 sm:right-auto sm:w-[280px]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-dark)]">Herramientas que usa</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {LANDING_TOOLS.slice(0, 4).map((tool) => (
                        <span
                          key={tool}
                          className="inline-flex items-center rounded-full border border-[rgba(242,193,78,.22)] bg-[rgba(242,193,78,.08)] px-2.5 py-1 text-[11px] font-medium text-[#F7D983]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="about" className="px-4 py-24 sm:px-6 sm:py-28" aria-labelledby="about-title">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-deep)]" aria-hidden="true" />
                About
              </span>
              <h2
                id="about-title"
                className="mt-5 max-w-xl font-display text-[clamp(1.9rem,3vw+0.8rem,3rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[var(--text)]"
              >
                Una vitrina profesional para <span className="text-[var(--gold-deep)]">talento técnico.</span>
              </h2>
              <span className="mt-5 block h-[3px] w-14 rounded-full bg-[var(--gold-deep)]" aria-hidden="true" />
            </Reveal>

            <Reveal delay={80}>
              <p className="max-w-[60ch] text-base leading-[1.7] text-[var(--muted)] sm:text-lg">
                DB Academy Portfolio ayuda a estudiantes y egresados a presentar su trabajo con claridad: perfil público, proyectos con contexto técnico y credenciales verificables. El objetivo es convertir experiencia real en un enlace profesional listo para compartir.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {['Perfil público por slug', 'Proyectos con contexto', 'Credenciales verificables'].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium text-[var(--text)]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <a
                href="#proceso"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--gold-deep)] px-6 py-3 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
              >
                Conocer el proceso <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>

        <section id="proceso" className="px-4 sm:px-6" aria-labelledby="process-title">
          <div className="mx-auto max-w-[1400px] rounded-[32px] border border-[var(--line-dark)] bg-[var(--ink-900)] px-6 py-16 text-white sm:px-10 sm:py-20 lg:px-14">
            <Reveal className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-dark)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" aria-hidden="true" />
                Proceso
              </span>
              <h2 id="process-title" className="mt-5 font-display text-[clamp(1.9rem,3vw+0.8rem,3rem)] font-extrabold leading-[1.1] tracking-[-0.02em]">
                Cómo pasamos de la experiencia a un <span className="text-[var(--gold)]">portafolio publicable.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[var(--muted-dark)]">
                Un flujo simple para ordenar información técnica, darle forma editorial y publicarla con confianza.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {LANDING_PROCESS.map((step, index) => {
                const Icon = PROCESS_ICONS[index];
                return (
                  <Reveal
                    key={step.title}
                    delay={index * 80}
                    className="rounded-[18px] border border-[var(--line-dark)] bg-[var(--ink-800)] p-6 transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-[rgba(242,193,78,.12)] text-[var(--gold)]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-[var(--muted-dark)]">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-[1.7] text-[var(--muted-dark)]">{step.text}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="proyectos" className="px-4 py-24 sm:px-6 sm:py-28" aria-labelledby="projects-title">
          <div className="mx-auto max-w-[1200px]">
            <Reveal className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-deep)]" aria-hidden="true" />
                Proyectos
              </span>
              <h2 id="projects-title" className="mt-5 font-display text-[clamp(1.9rem,3vw+0.8rem,3rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[var(--text)]">
                Trabajo real, presentado con <span className="text-[var(--gold-deep)]">claridad técnica.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[var(--muted)]">
                Proyectos y capacidades verificables dentro de este repositorio. Sin métricas inventadas.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {LANDING_PROJECTS.map((project, index) => (
                <Reveal key={project.id} delay={index * 80}>
                  <article className="group flex h-full flex-col rounded-[20px] border border-[var(--line)] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(15,30,36,0.06)] sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gold-deep)]">{project.category}</p>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors group-hover:border-[rgba(242,193,78,.45)] group-hover:text-[var(--gold-deep)]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text)]">{project.title}</h3>
                    <p className="mt-3 text-sm leading-[1.7] text-[var(--muted)] sm:text-base">{project.summary}</p>

                    <div className="mt-5 rounded-[14px] border border-[var(--line)] bg-[var(--paper-2)] px-4 py-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">Resultado verificable</p>
                      <p className="mt-1 text-sm font-medium text-[var(--text)]">{project.outcome}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--text)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {'note' in project && project.note ? (
                      <p className="mt-4 text-xs leading-[1.6] text-[var(--muted)]">{project.note}</p>
                    ) : null}

                    <div className="mt-6 border-t border-[var(--line)] pt-5">
                      <Link
                        href={project.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text)] transition-colors hover:text-[var(--gold-deep)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
                      >
                        {project.cta}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="px-4 pb-24 sm:px-6 sm:pb-28" aria-labelledby="faq-title">
          <div className="mx-auto max-w-[1200px]">
            <h2 id="faq-title" className="sr-only">Preguntas frecuentes</h2>
            <LandingFAQ />
          </div>
        </section>

        <section className="px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="mx-auto max-w-[1400px] rounded-[32px] border border-[var(--line-dark)] bg-[var(--ink-900)] px-6 py-16 text-center text-white sm:px-10 sm:py-20">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-dark)]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                {LANDING_OWNER.availability}
              </span>
              <h2 className="mt-6 font-display text-[clamp(1.9rem,3vw+0.8rem,3rem)] font-extrabold tracking-[-0.02em] text-balance">
                ¿Listo para construir un portafolio que <span className="text-[var(--gold)]">los reclutadores recuerden?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.7] text-[var(--muted-dark)]">
                Crea tu perfil, documenta tus proyectos y comparte un enlace profesional con tu trabajo técnico.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-3.5 text-sm font-bold text-[var(--ink-900)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(242,193,78,.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
                >
                  Trabajemos juntos <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="inline-flex items-center rounded-full border border-[var(--line-dark)] bg-white/5 px-5 py-3.5 text-sm text-[var(--muted-dark)]">
                  Contacto: <span className="ml-2 font-medium text-white">[Agregar email de contacto]</span>
                </span>
              </div>
            </Reveal>

            <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--line-dark)] pt-8 text-sm text-[var(--muted-dark)] sm:flex-row">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-[10px] border border-[rgba(242,193,78,.5)] font-display text-sm font-extrabold text-[var(--gold)]">
                  {LANDING_OWNER.monogram}
                </span>
                <span>{LANDING_OWNER.name} Portfolio</span>
              </div>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]">
                    {link.label}
                  </a>
                ))}
              </div>
              <p className="text-xs text-[var(--muted-dark)]">© {new Date().getFullYear()} {LANDING_OWNER.name}. Todos los derechos reservados.</p>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
