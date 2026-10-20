import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Smart Scanning",
  description:
    "Smart Scanning is Canada's authorized Proceq NDT dealer and rental provider, a sister company of Structure Scan Inc. and MB1Call, based in Winnipeg.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Smart Scanning Canada",
    description:
      "Authorized Proceq rentals and sales, with more than 50 years of combined GPR experience tied to Structure Scan's field work.",
    url: "/about",
    images: [
      {
        url: "/images/truck-decals.jpg",
        width: 1600,
        height: 808,
        alt: "Smart Scanning service trucks with Built for Professionals graphics",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <p className="font-display text-sm font-bold tracking-[0.18em] text-lime uppercase">
            About
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">
            About Smart Scanning Canada
          </h1>
        </div>
      </section>
      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6">
          <div className="space-y-4 text-lg text-muted">
            <p>
              Smart Scanning is Canada&apos;s only authorized dealer and rental provider
              for Proceq non-destructive testing equipment. The lineup covers subsurface
              imaging, concrete inspection, and infrastructure evaluation: the GPR
              units on this site, and an ever-expanding set of other NDT instruments.
            </p>
            <p>
              With more than 50 years of combined ground penetrating radar experience
              on staff, the team brings field knowledge to equipment choices. We support
              contractors, engineers, and asset owners with reliable gear, training, and
              guidance so a subsurface investigation starts with the right tool.
            </p>
            <p>
              The rental fleet and the GP sales list are there for short jobs and for
              crews who want the instrument full time. Either way, the aim is the same:
              see beneath the surface with confidence.
            </p>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/truck-decals.jpg"
              alt="Two Smart Scanning service trucks in a garage, with teal and lime graphics reading Built for Professionals and the Winnipeg address"
              width={1600}
              height={808}
              className="h-auto w-full"
            />
            <figcaption className="bg-slate px-4 py-3 text-sm text-muted">
              Service trucks at the Winnipeg shop, 7 Valde Avenue.
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="bg-slate">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="font-display text-3xl font-bold">
            Sister company of Structure Scan
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-muted">
            Smart Scanning is a sister company of{" "}
            <a className="text-link hover:text-lime" href={site.structureScan}>
              Structure Scan Inc.
            </a>
            , which provides GPR and utility locating services, and of{" "}
            <a className="text-link hover:text-lime" href={site.mb1call}>
              MB1Call
            </a>
            , which supplies construction marking products. The GPR experience on our
            staff comes from that field work: locating utilities, scanning structures,
            and using this class of equipment on real sites. When you rent or buy here,
            you are talking to people who have run the scans, not only a catalogue.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <a
              href={site.structureScan}
              className="rounded-2xl border border-white/10 bg-charcoal p-5 hover:border-lime"
            >
              <h3 className="font-display text-2xl font-bold text-text">Structure Scan Inc.</h3>
              <p className="mt-2 text-muted">GPR and utility locating services.</p>
            </a>
            <a
              href={site.mb1call}
              className="rounded-2xl border border-white/10 bg-charcoal p-5 hover:border-lime"
            >
              <h3 className="font-display text-2xl font-bold text-text">MB1Call</h3>
              <p className="mt-2 text-muted">Construction marking supplies.</p>
            </a>
            <a
              href={site.screeningEagle}
              className="rounded-2xl border border-white/10 bg-charcoal p-5 hover:border-lime"
            >
              <h3 className="font-display text-2xl font-bold text-text">Proceq / Screening Eagle</h3>
              <p className="mt-2 text-muted">
                Manufacturer of the NDT equipment we rent and sell. Their site lists the
                wider product range.
              </p>
            </a>
          </div>
          <p className="mt-8 text-muted">
            Field notes and instrument videos are on the{" "}
            <a className="text-link hover:text-lime" href={site.youtube}>
              Smart Scanning Canada YouTube channel
            </a>
            .
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
