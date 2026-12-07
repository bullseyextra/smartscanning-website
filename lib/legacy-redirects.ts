import type { NextConfig } from "next";
import { APEX_REDIRECT_HOSTS, CANONICAL_SITE_URL } from "./site";

type Redirect = NonNullable<
  Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>
>[number];

/**
 * Archived HTML paths from the Wayback CDX capture of smartscanning.ca.
 * Product pages go to the current instrument. Contact- and about-like pages
 * go to those routes. Everything else public (feeds, posts, old static HTML)
 * goes to the homepage. Assets, wp-json, and robots.txt are left alone.
 * Next matches an optional trailing slash on each source. Paths that contain
 * spaces are written with %20 because the redirect matcher sees the encoded
 * pathname.
 */
const LEGACY_PATHS: ReadonlyArray<readonly [string, string]> = [
  ["/product-gp8000", "/equipment/gp8000"],
  ["/product-gp8000/embed", "/equipment/gp8000"],
  ["/product-gp8000/feed", "/equipment/gp8000"],
  ["/proceq-gp8000", "/equipment/gp8000"],
  ["/product-gp8000lite", "/equipment/gp8000-lite"],
  ["/product-gp8000lite/embed", "/equipment/gp8000-lite"],
  ["/product-gp8000lite/feed", "/equipment/gp8000-lite"],
  ["/product-gp8100", "/equipment/gp8100"],
  ["/product-gp8100/embed", "/equipment/gp8100"],
  ["/product-gp8100/feed", "/equipment/gp8100"],
  ["/product-gp8800", "/equipment/gp8800"],
  ["/product-gp8800/embed", "/equipment/gp8800"],
  ["/product-gp8800/feed", "/equipment/gp8800"],
  ["/product-gs8000", "/equipment/gs8000"],
  ["/product-gs9000", "/equipment/gs9000"],
  ["/product-pundit", "/equipment/pd8050"],
  ["/product-pundit/embed", "/equipment/pd8050"],
  ["/product-pundit/feed", "/equipment/pd8050"],
  ["/products", "/rentals"],
  ["/products/embed", "/rentals"],
  ["/products/feed", "/rentals"],
  ["/rentals/embed", "/rentals"],
  ["/rentals/feed", "/rentals"],
  ["/about/embed", "/about"],
  ["/about/feed", "/about"],
  ["/aboutus.html", "/about"],
  ["/company%20profile.htm", "/about"],
  ["/contact/embed", "/contact"],
  ["/contact/feed", "/contact"],
  ["/contactus.html", "/contact"],
  ["/contact%20us.htm", "/contact"],
  ["/customerservice.htm", "/contact"],
  ["/email%20signup.htm", "/contact"],
  ["/email%20signup.html", "/contact"],
  ["/locations.html", "/contact"],
  ["/index.html", "/"],
  ["/index.htm", "/"],
  ["/faq.html", "/"],
  ["/faq_pg.htm", "/"],
  ["/bestpractices.html", "/"],
  ["/bridgedecks.html", "/"],
  ["/gpratwork.html", "/"],
  ["/gprinformation.html", "/"],
  ["/reports.html", "/"],
  ["/bridges.htm", "/"],
  ["/concrete%20inspection.htm", "/"],
  ["/gpr%20info.htm", "/"],
  ["/gpr%20information.htm", "/"],
  ["/gpr%20faq.htm", "/"],
  ["/gpr%20concrete%20scanning%20report1.htm", "/"],
  ["/gpr%20concrete%20surveying%20report2.htm", "/"],
  ["/pt%20cables.htm", "/"],
  ["/rebar.htm", "/"],
  ["/utility%20locating.htm", "/"],
  ["/utility%20locating/comm_lines.htm", "/"],
  ["/utility%20locating/power_lines.htm", "/"],
  ["/utility%20locating/under_ground_storage_tanks.htm", "/"],
  ["/voids.htm", "/"],
  ["/wall%20inspection.htm", "/"],
  ["/feed", "/"],
  ["/comments/feed", "/"],
  ["/author/admin", "/"],
  ["/author/admin/feed", "/"],
  ["/category/responsive", "/"],
  ["/category/uncategorized", "/"],
  ["/uncategorized/app-version-4", "/"],
  ["/uncategorized/hello-world", "/"],
  ["/uncategorized/hello-world/embed", "/"],
  ["/uncategorized/hello-world/feed", "/"],
  ["/sample-page/feed", "/"],
  ["/assets/images/ss-gpr%20vs%20x-ray.pdf", "/"],
  ["/news%20letter%206-23-09.pdf", "/"],
  ["/report%20on%20bridge%20deck%20condition%20assessment.pdf", "/"],
];

function hostRedirects(): Redirect[] {
  return APEX_REDIRECT_HOSTS.flatMap((host) => [
    {
      source: "/",
      has: [{ type: "host", value: host }],
      destination: `${CANONICAL_SITE_URL}/`,
      permanent: true,
    },
    {
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: `${CANONICAL_SITE_URL}/:path*`,
      permanent: true,
    },
  ]);
}

export function canonicalRedirects(): Redirect[] {
  const legacy = LEGACY_PATHS.map(([source, destination]) => ({
    source,
    destination,
    permanent: true as const,
  }));

  return [
    ...hostRedirects(),
    ...legacy,
    {
      source: "/:path+/",
      destination: "/:path+",
      permanent: true,
    },
  ];
}
