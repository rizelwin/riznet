// app/auth/route.ts
import { NextRequest, NextResponse } from 'next/server';

/**
 * Redirect all /auth/* requests to the login page.
 * Authentication is fully handled client-side via Supabase Auth.
 */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const origin = url.origin.trim();

  return NextResponse.redirect(new URL('/login', origin));
}

export const POST = GET;