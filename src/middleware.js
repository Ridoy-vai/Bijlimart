import { NextResponse } from "next/server";

// TODO: Replace with real authentication check (e.g. session cookie, JWT, NextAuth).
// Routes that require authentication before access.
const PROTECTED_ROUTES = ["/addProduct"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  // TODO: Implement a proper auth check here. For now we look for a
  // session token cookie as a placeholder — without it the route is blocked.
  const token = request.cookies.get("session_token")?.value;

  if (!token) {
    return new NextResponse("Unauthorized — authentication required", {
      status: 401,
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/addProduct/:path*"],
};
