import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getPublicProfileBySlug } from '@/lib/portfolio/service';
import { SAMPLE_PORTFOLIOS } from '@/lib/portfolio/showcaseData';
import { PortfolioView } from '@/components/PortfolioView';

export default async function PublicPortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = await getPublicProfileBySlug(slug);
  if (!profile) notFound();
  const sample = SAMPLE_PORTFOLIOS.find((p) => p.profile.slug === slug.toLowerCase());

  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)] text-[var(--text)]">
      <div className="px-4 pt-4 sm:px-6 sm:pt-6">
        <header className="mx-auto max-w-[1400px] rounded-[28px] bg-[var(--ink-900)] text-white border border-[var(--line-dark)]">
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <Link href="/" className="flex items-center gap-3 shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--gold)]/50 font-display text-sm font-bold text-[var(--gold)]">DB</span>
              <div className="leading-none">
                <div className="font-display text-lg font-bold tracking-tight">DB Academy</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[var(--muted-dark)]">Portfolio</div>
              </div>
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-bold text-[var(--ink-900)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(242,193,78,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink-900)]"
            >
              <span>Crear mi portafolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </header>
      </div>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <PortfolioView
          profile={profile}
          cohort={sample?.cohort}
          specialty={sample?.specialty}
          availability={sample?.availability}
          projects={sample?.projects}
          experiences={sample?.experiences}
          certificates={sample?.certificates}
          skills={sample?.skills}
        />
      </main>

      <footer className="px-4 pb-6 sm:px-6">
        <div className="mx-auto max-w-[1400px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-2 py-4 text-sm text-[var(--muted)]">
          <span>Perfil público verificado en DB Academy Portfolio</span>
          <span className="font-mono text-[var(--muted)]">/{profile.slug}</span>
        </div>
      </footer>
    </div>
  );
}