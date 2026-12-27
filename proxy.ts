import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { robotsTag } from "@/lib/site";

function withRobots(response: NextResponse) {
  response.headers.set("X-Robots-Tag", robotsTag);
  return response;
}

const redirects: Record<string, string> = {
  "/home": "/",
  "/welcome": "/#top",
  "/about": "/#about",
  "/working-together": "/#approach",
  "/pricing": "/#fees",
  "/contact": "/#contact",
  "/logo": "/#top",
};

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const target = redirects[path];
  if (!target) return withRobots(NextResponse.next());

  const location = new URL(target, request.url);
  return withRobots(
    new NextResponse(null, {
      status: 301,
      headers: { Location: location.toString() },
    }),
  );
}

export const config = {
  matcher: ["/:path*"],
};
