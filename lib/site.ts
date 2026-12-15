export const site = {
  name: "Smart Scanning Canada",
  legalName: "Smart Scanning Canada",
  phoneDisplay: "(204) 777-6590",
  phoneTel: "+12047776590",
  email: "info@smartscanning.ca",
  street: "7 Valde Avenue",
  city: "Winnipeg",
  region: "MB",
  postalCode: "R2C 2K8",
  country: "CA",
  countryName: "Canada",
  latitude: 49.9112631,
  longitude: -97.0028467,
  youtube: "https://www.youtube.com/@SmartScanningCanada",
  structureScan: "https://structurescan.ca",
  mb1call: "https://mb1call.ca",
  screeningEagle: "https://www.screeningeagle.com",
} as const;

export const CANONICAL_SITE_URL = "https://smartscanning.ca";

export const CANONICAL_HOST = "smartscanning.ca";

/**
 * Hosts that 308 to the apex. They must not also send noindex, or Google can
 * drop the redirect target. Every other host (previews, localhost) is noindex.
 */
export const APEX_REDIRECT_HOSTS = [
  "www.smartscanning.ca",
  "smartscanning-website.vercel.app",
] as const;

export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  return explicit || CANONICAL_SITE_URL;
}

export function localBusinessJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    image: `${siteUrl}/images/logo.png`,
    url: siteUrl,
    telephone: site.phoneTel,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.street,
      addressLocality: site.city,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: site.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.latitude,
      longitude: site.longitude,
    },
    areaServed: {
      "@type": "Country",
      name: site.countryName,
    },
    description:
      "Canada's exclusive source for authorized Proceq NDT rentals and sales. Smart Scanning rents and sells concrete and utility GPR plus ultrasonic, impact-echo, and cover-meter instruments, with training and guidance from our team.",
    sameAs: [site.youtube],
  };
}
