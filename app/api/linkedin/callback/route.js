import { NextResponse } from 'next/server';

// Step 2: exchange the code for a token, read the user's own name + photo, keep only those in a cookie.
export async function GET(request) {
  const u = new URL(request.url);
  const home = (p) => NextResponse.redirect(new URL(p, u.origin));
  const code = u.searchParams.get('code');
  const state = u.searchParams.get('state');
  if (u.searchParams.get('error')) return home('/?li=denied');
  if (!code || !state || state !== request.cookies.get('li_state')?.value) return home('/?li=error');

  const tok = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: `${u.origin}/api/linkedin/callback`,
      client_id: process.env.LINKEDIN_CLIENT_ID ?? '',
      client_secret: process.env.LINKEDIN_CLIENT_SECRET ?? '',
    }),
  });
  if (!tok.ok) return home('/?li=error');
  const { access_token, expires_in } = await tok.json();
  const info = await fetch('https://api.linkedin.com/v2/userinfo', { headers: { Authorization: `Bearer ${access_token}` } });
  if (!info.ok) return home('/?li=error');
  const p = await info.json();

  const data = JSON.stringify({
    name: p.name || [p.given_name, p.family_name].filter(Boolean).join(' ') || null,
    picture: p.picture || null,
    sub: p.sub || null,
  });
  const res = home('/?li=connected');
  res.cookies.set('li_profile', Buffer.from(data).toString('base64url'), {
    httpOnly: true, sameSite: 'lax', secure: u.origin.startsWith('https'), maxAge: 86400, path: '/',
  });
  if (process.env.LINKEDIN_ENABLE_POSTING === '1') {
    res.cookies.set('li_token', access_token, {
      httpOnly: true, sameSite: 'lax', secure: u.origin.startsWith('https'), maxAge: Math.min(expires_in || 3600, 86400), path: '/',
    });
  }
  res.cookies.delete('li_state');
  return res;
}
