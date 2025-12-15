import { NextResponse } from 'next/server';

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

function unauthorized() {
  return new NextResponse('Auth required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Blacklist Panel"' },
  });
}

export default function middleware(req) {
  const user = process.env.PANEL_USER || '';
  const pass = process.env.PANEL_PASS || '';

  // If creds are not set, do NOT block (developer convenience).
  // For production: set PANEL_USER & PANEL_PASS on Vercel.
  if (!user || !pass) return NextResponse.next();

  const auth = req.headers.get('authorization') || '';
  if (!auth.startsWith('Basic ')) return unauthorized();

  const b64 = auth.slice('Basic '.length);
  let decoded = '';
  try {
    decoded = Buffer.from(b64, 'base64').toString('utf8');
  } catch {
    return unauthorized();
  }
  const [u, p] = decoded.split(':');

  if (u === user && p === pass) return NextResponse.next();
  return unauthorized();
}