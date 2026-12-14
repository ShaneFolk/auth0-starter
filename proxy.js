import { auth0 } from "@/lib/auth0";

// Next.js runs this before each matching request.
// auth0.middleware adds the /auth/* routes (login, logout, callback...)
// and keeps the session cookie up to date.
export async function proxy(request) {
  return await auth0.middleware(request);
}

// Which requests go through the proxy: everything except static files
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};