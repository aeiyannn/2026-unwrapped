import { NextResponse } from 'next/server';
import { readProfile } from '../../../../lib/linkedin';

export const dynamic = 'force-dynamic';

// Same-origin proxy so the photo can be drawn on the card canvas (LinkedIn's CDN sends no CORS headers).
export async function GET(request) {
  const pic = readProfile(request)?.picture;
  let host = '';
  try { host = new URL(pic).hostname; } catch {}
  if (!pic || !(host === 'licdn.com' || host.endsWith('.licdn.com'))) return new NextResponse('No photo', { status: 404 });
  const r = await fetch(pic);
  if (!r.ok) return new NextResponse('Photo unavailable', { status: 502 });
  return new NextResponse(r.body, { headers: { 'content-type': r.headers.get('content-type') || 'image/jpeg', 'cache-control': 'private, max-age=3600' } });
}
