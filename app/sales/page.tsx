import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { EquipmentCard } from "@/components/EquipmentCard";
import { saleEquipment } from "@/lib/equipment";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Proceq Equipment Sales",
  description:
    "Buy authorized Proceq concrete GPR in Canada: GP8000, GP8000 Lite, GP8100, and GP8800. Quotes from Smart Scanning. No online checkout.",
  alternates: { canonical: "/sales" },
  openGraph: {
    title: "Proceq Equipment Sales | Smart Scanning Canada",
    description:
      "The four GP-series concrete GPR models are available to purchase from Smart Scanning Canada.",
    url: "/sales",
  },
};

export default function SalesPage() {
  return (
    <>
      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <p className="font-display text-sm font-bold tracking-[0.18em] text-lime uppercase">
            Sales
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold md:text-5xl">
            Proceq NDT product sales
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-muted">
            Fast concrete inspections and structural imaging start with the right GPR.
            Smart Scanning sells four Proceq concrete models: the GP8000, GP8000 Lite,
            GP8100, and GP8800. Ask for a quote at {site.phoneDisplay} or {site.email}.
            Prices are not listed here, and this site does not take payment.
          </p>
        </div>
      </section>
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="font-display text-3xl font-bold">Concrete GPR for sale</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {saleEquipment.map((item) => (
              <EquipmentCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-slate">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="font-display text-3xl font-bold">Rental-only instruments</h2>
          <p className="mt-3 max-w-3xl text-muted">
            The GS8000, GS9000 GX1, Pundit PD8050, PI8000, and PM8000 stay in the rental
            fleet. They are not offered for sale on this site.
          </p>
          <Link href="/rentals" className="mt-5 inline-flex font-semibold text-link hover:text-lime">
            View the rental catalog
          </Link>
        </div>
      </section>
      <CtaBand
        title="Ask for a purchase quote"
        body="Tell us which GP model, where it will live, and whether you also need training on the app."
      />
    </>
  );
}
