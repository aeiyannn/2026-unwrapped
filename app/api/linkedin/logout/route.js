import { NextResponse } from 'next/server';

export async function GET(request) {
  const res = NextResponse.redirect(new URL('/', request.url));
  res.cookies.delete('li_profile'); res.cookies.delete('li_token');
  return res;
}
