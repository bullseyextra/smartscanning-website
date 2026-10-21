import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { EquipmentCard } from "@/components/EquipmentCard";
import { equipment } from "@/lib/equipment";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Smart Scanning Canada | Authorized Proceq NDT Rentals",
  },
  description:
    "Canada's exclusive source for authorized Proceq NDT rentals. Rent or buy concrete and utility GPR, plus ultrasonic, impact-echo, and cover-meter gear, anywhere in Canada.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Smart Scanning Canada | Authorized Proceq NDT Rentals",
    description:
      "Where you need it. When you need it. Authorized Proceq GPR and NDT rentals and sales from Winnipeg.",
    url: "/",
  },
};

const industries = [
  {
    title: "Concrete and structures",
    text: "Rebar, post-tension cables, conduits, cover depth, thickness, and defects before anyone drills or cores.",
  },
  {
    title: "Utilities and SUE",
    text: "GS8000 and GS9000 surveys for buried pipes, cables, and other obstructions on construction sites.",
  },
  {
    title: "Bridges, decks, and tunnels",
    text: "Bridge-deck and large-slab programs with GPR arrays, pulse echo, or impact echo, depending on the question.",
  },
  {
    title: "Roads and pavement",
    text: "Pavement and subsurface mapping when the scope is a corridor, not a single slab.",
  },
  {
    title: "Foundations",
    text: "Pile integrity and impact-echo checks with the Pundit PI8000 when the question is length, thickness, or a major defect.",
  },
  {
    title: "Geotechnical and investigation",
    text: "Soil layers, tanks, and other buried targets called out on the GS8000 application list.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/45" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
          <p className="font-display text-sm font-bold tracking-[0.22em] text-lime uppercase">
            Built for Professionals
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight font-bold text-text md:text-6xl">
            Canada&apos;s Exclusive Source for Authorized Proceq NDT Rentals
          </h1>
          <p className="mt-4 font-display text-2xl text-link md:text-3xl">
            Where you need it. When you need it.
          </p>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Smart Scanning supplies subsurface imaging and concrete inspection tools
            for contractors, engineers, and infrastructure crews across Canada. As an
            authorized Proceq dealer and rental provider, we rent and sell the full
            lineup, and we deliver the instrument and the guidance to see beneath
            the surface with confidence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/rentals"
              className="inline-flex justify-center rounded-full bg-lime px-5 py-3 font-semibold text-ink hover:bg-lime/90"
            >
              Browse rentals
            </Link>
            <Link
              href="/sales"
              className="inline-flex justify-center rounded-full border border-white/30 px-5 py-3 font-semibold text-text hover:border-lime hover:text-lime"
            >
              Equipment for sale
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-charcoal">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3 md:px-6">
          {[
            ["Authorized Proceq", "Dealer and rental provider for the Screening Eagle NDT line in Canada."],
            ["50+ years", "Combined GPR experience on staff, from field locating and structural scanning."],
            ["Canada-wide", "Short rentals and purchases quoted from the Winnipeg desk."],
          ].map(([title, text]) => (
            <div key={title} className="border-l-4 border-lime pl-4">
              <h2 className="font-display text-2xl font-bold text-text">{title}</h2>
              <p className="mt-2 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2 md:px-6">
          <article className="rounded-2xl border border-white/10 bg-charcoal p-6">
            <p className="text-sm font-bold tracking-wide text-lime uppercase">Rentals</p>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Flexible equipment rentals across Canada
            </h2>
            <p className="mt-3 text-muted">
              Every instrument on this site can be rented: four concrete GPR scanners,
              the GS8000 and GS9000 GX1 mapping systems, the Pundit PD8050, the Pundit
              PI8000, and the Profometer PM8000. Tell us the dates, the city, and the
              question you need answered.
            </p>
            <Link href="/rentals" className="mt-5 inline-flex font-semibold text-link hover:text-lime">
              Open the rental catalog
            </Link>
          </article>
          <article className="rounded-2xl border border-white/10 bg-slate p-6">
            <p className="text-sm font-bold tracking-wide text-lime uppercase">Sales</p>
            <h2 className="mt-2 font-display text-3xl font-bold">
              The same lineup, available to buy
            </h2>
            <p className="mt-3 text-muted">
              Every instrument in the rental catalog is also for sale: the concrete GPR
              scanners, the GS8000 and GS9000 GX1, the Pundit PD8050, the Pundit PI8000,
              and the Profometer PM8000. Quotes come from {site.email}. This site does
              not list prices or take orders online.
            </p>
            <Link href="/sales" className="mt-5 inline-flex font-semibold text-link hover:text-lime">
              See equipment for sale
            </Link>
          </article>
        </div>
      </section>

      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="font-display text-4xl font-bold">Equipment highlights</h2>
          <p className="mt-3 max-w-3xl text-lg text-muted">
            Authorized Proceq instruments. Specifications on each page come from the
            Smart Scanning product sheets or Screening Eagle&apos;s public pages.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item) => (
              <EquipmentCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="font-display text-4xl font-bold">Industries we equip</h2>
          <p className="mt-3 max-w-3xl text-lg text-muted">
            Smart Scanning supplies the instrument, training, and guidance. Field GPR
            and utility locating services are the work of our sister company,{" "}
            <a
              href="https://structurescan.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link hover:text-lime"
            >
              Structure Scan Inc.
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {industries.map((industry) => (
              <li key={industry.title} className="rounded-2xl bg-slate p-5">
                <h3 className="font-display text-2xl font-bold text-text">{industry.title}</h3>
                <p className="mt-2 text-muted">{industry.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-charcoal">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:px-6">
          <div>
            <h2 className="font-display text-4xl font-bold">Why professionals call Smart Scanning</h2>
            <ul className="mt-6 space-y-4 text-muted">
              <li>
                <strong className="text-text">The right unit, not a generic radar.</strong>{" "}
                Concrete GPR, a 50-channel utility array, pulse echo, impact echo, and a
                cover meter are different tools. We help you pick one.
              </li>
              <li>
                <strong className="text-text">People who have run GPR.</strong> Staff
                bring more than 50 years of combined ground penetrating radar experience
                from Structure Scan&apos;s field work.
              </li>
              <li>
                <strong className="text-text">Training with the rental.</strong> Setup,
                app workflow, and what the scan can and cannot show, before the unit
                leaves.
              </li>
              <li>
                <strong className="text-text">One phone number.</strong>{" "}
                <a className="text-link hover:text-lime" href={`tel:${site.phoneTel}`}>
                  {site.phoneDisplay}
                </a>{" "}
                or{" "}
                <a className="text-link hover:text-lime" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                .
              </li>
            </ul>
            <Link href="/about" className="mt-6 inline-flex font-semibold text-link hover:text-lime">
              Read about Smart Scanning
            </Link>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/gs8000-in-use.jpg"
              alt="Technician pushing a Proceq GS8000 along a paved roadside while watching the scan on a tablet"
              width={1536}
              height={1152}
              className="h-auto w-full"
            />
            <figcaption className="bg-slate px-4 py-3 text-sm text-muted">
              GS8000 utility GPR in the field.
            </figcaption>
          </figure>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
