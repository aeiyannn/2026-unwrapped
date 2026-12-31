import { NextResponse } from 'next/server';
import { readProfile } from '../../../../lib/linkedin';

export const dynamic = 'force-dynamic';

const API = 'https://api.linkedin.com/rest';
const VERSION = process.env.LINKEDIN_API_VERSION || '202504';

// Official LinkedIn Posts API: upload the card PNG, then publish a post as the signed-in member.
export async function POST(request) {
  const token = request.cookies.get('li_token')?.value;
  const sub = readProfile(request)?.sub;
  if (!token || !sub) return NextResponse.json({ error: 'not_connected' }, { status: 401 });

  const form = await request.formData().catch(() => null);
  const file = form?.get('image');
  const caption = String(form?.get('caption') || '').slice(0, 1200);
  if (!(file instanceof Blob) || file.size === 0 || file.size > 8_000_000 || !caption) {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    'Linkedin-Version': VERSION,
    'X-Restli-Protocol-Version': '2.0.0',
    'content-type': 'application/json',
  };
  const owner = `urn:li:person:${sub}`;

  const init = await fetch(`${API}/images?action=initializeUpload`, {
    method: 'POST', headers, body: JSON.stringify({ initializeUploadRequest: { owner } }),
  });
  if (!init.ok) return NextResponse.json({ error: 'upload_init_failed', status: init.status }, { status: 502 });
  const { value } = await init.json();

  const put = await fetch(value.uploadUrl, { method: 'PUT', headers: { Authorization: `Bearer ${token}` }, body: Buffer.from(await file.arrayBuffer()) });
  if (!put.ok) return NextResponse.json({ error: 'upload_failed', status: put.status }, { status: 502 });

  const post = await fetch(`${API}/posts`, {
    method: 'POST', headers,
    body: JSON.stringify({
      author: owner, commentary: caption, visibility: 'PUBLIC',
      distribution: { feedDistribution: 'MAIN_FEED', targetEntities: [], thirdPartyDistributionChannels: [] },
      content: { media: { title: 'My AI Trading Card 2026', altText: caption, id: value.image } },
      lifecycleState: 'PUBLISHED', isReshareDisabledByAuthor: false,
    }),
  });
  if (!post.ok) return NextResponse.json({ error: 'post_failed', status: post.status }, { status: 502 });
  return NextResponse.json({ ok: true, id: post.headers.get('x-restli-id') });
}
