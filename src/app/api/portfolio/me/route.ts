import { NextResponse } from 'next/server';
import { requireAuthUser } from '@/lib/auth/server';
import { getMyProfile, updateMyProfile } from '@/lib/portfolio/service';
import { validateProfileFields } from '@/lib/portfolio/validation';

function getErrorMessage(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (e && typeof e === 'object' && 'message' in e && typeof (e as { message: unknown }).message === 'string') {
    return (e as { message: string }).message;
  }
  return 'ERROR';
}

export async function GET() {
  try {
    const user = await requireAuthUser();
    const profile = await getMyProfile(user);
    return NextResponse.json({ profile });
  } catch (e) {
    const msg = getErrorMessage(e);
    console.error('[GET /api/portfolio/me]', e);
    return NextResponse.json({ error: msg }, { status: msg === 'UNAUTHORIZED' ? 401 : 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const user = await requireAuthUser();
    const patch = await req.json();
    const errors = validateProfileFields({
      full_name: typeof patch.full_name === 'string' ? patch.full_name : '',
      slug: typeof patch.slug === 'string' ? patch.slug : '',
      email_public: typeof patch.email_public === 'string' ? patch.email_public : null,
      phone_public: typeof patch.phone_public === 'string' ? patch.phone_public : null,
      website_url: typeof patch.website_url === 'string' ? patch.website_url : null,
      profile_image_url: typeof patch.profile_image_url === 'string' ? patch.profile_image_url : null,
      cover_image_url: typeof patch.cover_image_url === 'string' ? patch.cover_image_url : null,
      is_public: Boolean(patch.is_public),
    });
    const firstError = Object.values(errors)[0];
    if (firstError) {
      return NextResponse.json({ error: firstError, fieldErrors: errors }, { status: 400 });
    }
    const profile = await updateMyProfile(user.uid, patch);
    return NextResponse.json({ profile });
  } catch (e) {
    const msg = getErrorMessage(e);
    console.error('[PATCH /api/portfolio/me]', e);
    return NextResponse.json({ error: msg }, { status: msg === 'UNAUTHORIZED' ? 401 : 500 });
  }
}
