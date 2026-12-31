import { NextResponse } from 'next/server';
import { readProfile } from '../../../../lib/linkedin';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const configured = Boolean(process.env.LINKEDIN_CLIENT_ID && process.env.LINKEDIN_CLIENT_SECRET);
  const p = readProfile(request);
  return NextResponse.json({ configured, connected: Boolean(p), name: p?.name ?? null, hasPhoto: Boolean(p?.picture), canPost: Boolean(p?.sub && request.cookies.get('li_token')?.value) });
}
