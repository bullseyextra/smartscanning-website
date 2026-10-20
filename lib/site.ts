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
  structureScan: "https://www.structurescan.ca/",
  mb1call: "https://mb1call.ca/",
  screeningEagle: "https://www.screeningeagle.com/",
} as const;

export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;
  if (
    process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  ) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "https://smartscanning.ca";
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
      "Canada's exclusive source for authorized Proceq NDT rentals and sales. Smart Scanning rents and sells concrete and utility GPR plus ultrasonic, impact-echo, and cover-meter instruments, with training and guidance from Winnipeg.",
    sameAs: [site.youtube],
  };
}
