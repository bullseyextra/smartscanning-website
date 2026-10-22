import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { APEX_REDIRECT_HOSTS, CANONICAL_HOST } from "@/lib/site";

const PASSTHROUGH_HOSTS = new Set<string>([
  CANONICAL_HOST,
  ...APEX_REDIRECT_HOSTS,
]);

function hostnameOf(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  return host.split(":")[0].toLowerCase();
}

export function proxy(request: NextRequest) {
  if (PASSTHROUGH_HOSTS.has(hostnameOf(request))) {
    return NextResponse.next();
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
