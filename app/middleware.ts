import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const url = req.nextUrl.clone();

  const publicRoutes = ["/login", "/signup"];
  const isPublic = publicRoutes.includes(url.pathname);

  console.log("TOKEN:", token);
  console.log("IS PUBLIC:", isPublic);

  // Protect private routes
  if (!token && !isPublic) {
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Redirect logged-in users away from public routes
  if (token && isPublic) {
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/signup",
    "/dashboard/:path*",
    "/profile/:path*",
    "/settings/:path*",
  ],
};
