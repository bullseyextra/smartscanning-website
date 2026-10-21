import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { EquipmentCard } from "@/components/EquipmentCard";
import { equipmentGroups, saleEquipment } from "@/lib/equipment";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Proceq Equipment Sales",
  description:
    "Buy any authorized Proceq instrument Smart Scanning rents: GP8000, GP8000 Lite, GP8100, GP8800, GS8000, GS9000 GX1, Pundit PD8050, Pundit PI8000, and Profometer PM8000. Quotes from Winnipeg. No online checkout.",
  alternates: { canonical: "/sales" },
  openGraph: {
    title: "Proceq Equipment Sales | Smart Scanning Canada",
    description:
      "The full Proceq rental lineup is also for sale from Smart Scanning Canada: concrete GPR scanners, subsurface and utility mapping GPR, Pundit ultrasonic and acoustic testing, and Profometer cover meters.",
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
            Every instrument available to rent is also available to buy: the GP8000,
            GP8000 Lite, GP8100, GP8800, GS8000, GS9000 GX1, Pundit PD8050, Pundit
            PI8000, and Profometer PM8000. Ask for a quote at {site.phoneDisplay} or{" "}
            {site.email}. Prices are not listed here, and this site does not take
            payment.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {equipmentGroups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex rounded-full border border-white/15 px-4 py-2 font-semibold text-link hover:border-lime hover:text-lime"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {equipmentGroups.map((group, index) => {
        const items = saleEquipment.filter((item) => item.group === group.title);
        return (
          <section
            key={group.id}
            id={group.id}
            className={index % 2 === 0 ? "bg-ink" : "bg-slate"}
          >
            <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
              <h2 className="font-display text-3xl font-bold">{group.title}</h2>
              <p className="mt-3 max-w-3xl text-lg text-muted">{group.description}</p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <EquipmentCard key={item.slug} item={item} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <CtaBand
        title="Ask for a purchase quote"
        body="Tell us which instrument you want to buy, where it will live, and whether you also need training on the app."
      />
    </>
  );
}
