import { NextResponse } from 'next/server';
import { readProfile } from '../../../../lib/linkedin';

export const dynamic = 'force-dynamic';
export const maxDuration = 120;

const API = 'https://api.linkedin.com/rest';
const VERSION = process.env.LINKEDIN_API_VERSION || '202504';
const PART = 4 * 1024 * 1024;

// Official LinkedIn Videos + Posts API: upload the MP4 in 4 MB parts, finalize, then publish.
export async function POST(request) {
  const token = request.cookies.get('li_token')?.value;
  const sub = readProfile(request)?.sub;
  if (!token || !sub) return NextResponse.json({ error: 'not_connected' }, { status: 401 });

  const form = await request.formData().catch(() => null);
  const file = form?.get('video');
  const caption = String(form?.get('caption') || '').slice(0, 1200);
  if (!(file instanceof Blob) || file.size === 0 || file.size > 200_000_000 || !caption || !/mp4/.test(file.type)) {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  }
  const headers = { Authorization: `Bearer ${token}`, 'Linkedin-Version': VERSION, 'X-Restli-Protocol-Version': '2.0.0', 'content-type': 'application/json' };
  const owner = `urn:li:person:${sub}`;
  const buf = Buffer.from(await file.arrayBuffer());

  const init = await fetch(`${API}/videos?action=initializeUpload`, {
    method: 'POST', headers,
    body: JSON.stringify({ initializeUploadRequest: { owner, fileSizeBytes: buf.length, uploadCaptions: false, uploadThumbnail: false } }),
  });
  if (!init.ok) return NextResponse.json({ error: 'upload_init_failed', status: init.status }, { status: 502 });
  const { value } = await init.json();

  const etags = [];
  for (const part of value.uploadInstructions) {
    const chunk = buf.subarray(part.firstByte, part.lastByte + 1);
    const put = await fetch(part.uploadUrl, { method: 'PUT', headers: { 'content-type': 'application/octet-stream' }, body: chunk });
    if (!put.ok) return NextResponse.json({ error: 'upload_failed', status: put.status }, { status: 502 });
    etags.push(put.headers.get('etag'));
  }

  const fin = await fetch(`${API}/videos?action=finalizeUpload`, {
    method: 'POST', headers,
    body: JSON.stringify({ finalizeUploadRequest: { video: value.video, uploadToken: value.uploadToken || '', uploadedPartIds: etags } }),
  });
  if (!fin.ok) return NextResponse.json({ error: 'finalize_failed', status: fin.status }, { status: 502 });

  const post = await fetch(`${API}/posts`, {
    method: 'POST', headers,
    body: JSON.stringify({
      author: owner, commentary: caption, visibility: 'PUBLIC',
      distribution: { feedDistribution: 'MAIN_FEED', targetEntities: [], thirdPartyDistributionChannels: [] },
      content: { media: { title: 'My 2026 in code', id: value.video } },
      lifecycleState: 'PUBLISHED', isReshareDisabledByAuthor: false,
    }),
  });
  if (!post.ok) return NextResponse.json({ error: 'post_failed', status: post.status }, { status: 502 });
  return NextResponse.json({ ok: true });
}
