export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: [
    // Match all routes except static files, api routes, and auth routes
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
};
