import { NextResponse } from 'next/server';

// Step 1: send the user to LinkedIn's official consent screen (Sign In with LinkedIn using OpenID Connect).
export async function GET(request) {
  const clientId = process.env.LINKEDIN_CLIENT_ID;
  const { origin } = new URL(request.url);
  if (!clientId || !process.env.LINKEDIN_CLIENT_SECRET) {
    return NextResponse.redirect(new URL('/?li=unconfigured', origin));
  }
  const state = crypto.randomUUID();
  const url = new URL('https://www.linkedin.com/oauth/v2/authorization');
  url.search = new URLSearchParams({
    response_type: 'code',
    client_id: clientId,
    redirect_uri: `${origin}/api/linkedin/callback`,
    state,
    scope: process.env.LINKEDIN_ENABLE_POSTING === '1' ? 'openid profile w_member_social' : 'openid profile',
  }).toString();
  const res = NextResponse.redirect(url);
  res.cookies.set('li_state', state, { httpOnly: true, sameSite: 'lax', secure: origin.startsWith('https'), maxAge: 600, path: '/' });
  return res;
}
