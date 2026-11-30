import { NextResponse } from 'next/server';
import { getPublicProfileBySlug } from '@/lib/portfolio/service';

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const profile = await getPublicProfileBySlug(slug);
    if (!profile) return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
    return NextResponse.json({ profile });
  } catch (e) {
    const msg =
      e instanceof Error
        ? e.message
        : e && typeof e === 'object' && 'message' in e && typeof (e as { message: unknown }).message === 'string'
          ? (e as { message: string }).message
          : 'ERROR';
    console.error('[GET /api/portfolio/public/[slug]]', e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
