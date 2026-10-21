import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { InquiryForm } from "@/components/InquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Smart Scanning",
  description:
    "Request a Proceq rent or buy quote from Smart Scanning Canada. Call (204) 777-6590, email info@smartscanning.ca, or visit 7 Valde Avenue, Winnipeg MB R2C 2K8.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Smart Scanning Canada",
    description:
      "Rent or buy quotes for the full authorized Proceq lineup. Winnipeg office, Canada-wide delivery.",
    url: "/contact",
  },
};

const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=-97.01285%2C49.90626%2C-96.99285%2C49.91626&layer=mapnik&marker=${site.latitude}%2C${site.longitude}`;

export default function ContactPage() {
  return (
    <>
      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <p className="font-display text-sm font-bold tracking-[0.18em] text-lime uppercase">
            Contact
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            Contact Smart Scanning Canada
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-muted">
            Rental quotes, purchase questions, and training requests all come through
            the Winnipeg desk.
          </p>
        </div>
      </section>
      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-5 md:px-6">
          <div className="md:col-span-3">
            <h2 className="font-display text-3xl font-bold">Request a quote</h2>
            <p className="mt-2 text-muted">
              Choose rent or buy for any instrument in the lineup.
            </p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-slate p-5 md:p-6">
              <Suspense fallback={<p className="text-muted">Loading the inquiry form…</p>}>
                <InquiryForm />
              </Suspense>
            </div>
          </div>
          <aside className="md:col-span-2">
            <h2 className="font-display text-3xl font-bold">Winnipeg office</h2>
            <address className="mt-4 space-y-2 text-lg not-italic text-muted">
              <p>
                {site.street}
                <br />
                {site.city} {site.region} {site.postalCode}
              </p>
              <p>
                <a className="text-link hover:text-lime" href={`tel:${site.phoneTel}`}>
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <a className="text-link hover:text-lime" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </address>
            <figure className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/images/contact-photo.jpg"
                alt="Smart Scanning service truck parked outside the Winnipeg office, with a concrete GPR kit and an iPad on the tailgate"
                width={1600}
                height={1200}
                className="h-auto w-full"
              />
            </figure>
          </aside>
        </div>
      </section>
      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="font-display text-3xl font-bold">Map</h2>
          <p className="mt-2 text-muted">7 Valde Avenue, Winnipeg, Manitoba.</p>
          <iframe
            title="Map showing Smart Scanning Canada at 7 Valde Avenue, Winnipeg"
            src={mapSrc}
            className="mt-4 h-80 w-full rounded-2xl border border-white/10"
            loading="lazy"
          />
          <p className="mt-3">
            <a
              className="font-semibold text-link hover:text-lime"
              href={`https://www.openstreetmap.org/?mlat=${site.latitude}&mlon=${site.longitude}#map=17/${site.latitude}/${site.longitude}`}
            >
              Open this address in OpenStreetMap
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
