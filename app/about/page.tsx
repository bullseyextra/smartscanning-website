import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { LogoMark } from "@/components/LogoMark";
import { YouTubeLink } from "@/components/YouTubeLink";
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
        url: "/images/logo.png",
        width: 2072,
        height: 450,
        alt: "Smart Scanning logo",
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
              The same lineup is available to rent for a short job, for long-term
              rentals, or to buy for a crew that wants the instrument full time. Either
              way, the aim is the same: see beneath the surface with confidence.
            </p>
          </div>
          <LogoMark />
        </div>
      </section>
      <section className="bg-slate">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="font-display text-3xl font-bold">
            A part of the Structure Scan group of companies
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
            and using this class of equipment on real sites. When you deal with Smart
            Scanning, you&apos;re dealing with people that use this equipment daily.
            First-hand knowledge from industry experts.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <a
              href={site.structureScan}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-charcoal p-5 hover:border-lime"
            >
              <Image
                src="/images/partners/structure-scan.png"
                alt=""
                width={1000}
                height={625}
                className="h-16 w-auto max-w-full bg-transparent object-contain"
              />
              <h3 className="mt-4 font-display text-2xl font-bold text-text">
                Structure Scan Inc.
                <span className="sr-only"> (opens in a new tab)</span>
              </h3>
              <p className="mt-2 text-muted">GPR and utility locating services.</p>
            </a>
            <a
              href={site.mb1call}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-charcoal p-5 hover:border-lime"
            >
              <Image
                src="/images/partners/mb1call.png"
                alt=""
                width={876}
                height={433}
                className="h-16 w-auto max-w-full bg-transparent object-contain"
              />
              <h3 className="mt-4 font-display text-2xl font-bold text-text">
                MB1Call
                <span className="sr-only"> (opens in a new tab)</span>
              </h3>
              <p className="mt-2 text-muted">Construction marking supplies.</p>
            </a>
            <a
              href={site.screeningEagle}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-charcoal p-5 hover:border-lime"
            >
              <p className="font-display text-sm font-bold tracking-[0.12em] text-lime uppercase">
                Authorized Proceq / Screening Eagle dealer
              </p>
              <Image
                src="/images/partners/screening-eagle.png"
                alt=""
                width={830}
                height={800}
                className="mt-3 h-16 w-auto bg-transparent object-contain"
              />
              <h3 className="mt-4 font-display text-2xl font-bold text-text">
                Screening Eagle
                <span className="sr-only"> (opens in a new tab)</span>
              </h3>
              <p className="mt-2 text-muted">
                Manufacturer of the Proceq NDT equipment we rent and sell. Their site
                lists the wider product range.
              </p>
            </a>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-2 text-muted">
            Field notes and instrument videos are on <YouTubeLink />
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
