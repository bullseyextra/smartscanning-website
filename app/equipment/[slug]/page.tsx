import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { equipment, getEquipment } from "@/lib/equipment";
import { getSiteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return equipment.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata(
  props: PageProps<"/equipment/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const item = getEquipment(slug);
  if (!item) return { title: "Equipment" };
  return {
    title: item.name,
    description: item.metaDescription,
    alternates: { canonical: `/equipment/${item.slug}` },
    openGraph: {
      title: `${item.name} | Smart Scanning Canada`,
      description: item.metaDescription,
      url: `/equipment/${item.slug}`,
      images: [
        {
          url: item.images[0].src,
          width: item.images[0].width,
          height: item.images[0].height,
          alt: item.images[0].alt,
        },
      ],
    },
  };
}

export default async function EquipmentPage(props: PageProps<"/equipment/[slug]">) {
  const { slug } = await props.params;
  const item = getEquipment(slug);
  if (!item) notFound();

  const siteUrl = getSiteUrl();
  const offers = [
    item.rental
      ? {
          "@type": "Offer",
          name: "Rental",
          availability: "https://schema.org/InStock",
          url: `${siteUrl}/contact?equipment=${item.slug}&intent=rental`,
          areaServed: "CA",
          seller: { "@type": "Organization", name: site.name },
        }
      : null,
    item.sale
      ? {
          "@type": "Offer",
          name: "Sale",
          availability: "https://schema.org/InStock",
          url: `${siteUrl}/contact?equipment=${item.slug}&intent=sale`,
          areaServed: "CA",
          seller: { "@type": "Organization", name: site.name },
        }
      : null,
  ].filter(Boolean);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: item.summary,
    image: item.images.map((image) => `${siteUrl}${image.src}`),
    brand: { "@type": "Brand", name: "Proceq" },
    manufacturer: { "@type": "Organization", name: "Screening Eagle" },
    category: item.category,
    url: `${siteUrl}/equipment/${item.slug}`,
    offers,
  };

  const related = equipment.filter((other) => other.slug !== item.slug && other.group === item.group).slice(0, 3);

  return (
    <>
      <JsonLd data={productJsonLd} />
      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="hover:text-lime">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={item.sale ? "/sales" : "/rentals"} className="hover:text-lime">
                  {item.sale ? "Sales" : "Rentals"}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-text">{item.name}</li>
            </ol>
          </nav>
          <p className="mt-4 text-sm font-bold tracking-wide text-lime uppercase">
            {item.category}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">{item.name}</h1>
          <ul className="mt-4 flex flex-wrap gap-2">
            <li className="rounded-full border border-teal/50 px-3 py-1 text-sm text-link">
              Available to rent
            </li>
            {item.sale ? (
              <li className="rounded-full border border-lime/50 px-3 py-1 text-sm text-lime">
                Available to buy
              </li>
            ) : (
              <li className="rounded-full border border-white/15 px-3 py-1 text-sm text-muted">
                Rental only
              </li>
            )}
          </ul>
        </div>
      </section>
      <section className="bg-ink">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6">
          <div className="space-y-4">
            {item.images.map((image) => (
              <figure key={image.src} className="overflow-hidden rounded-2xl border border-white/10 bg-slate">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="h-auto w-full object-contain"
                />
              </figure>
            ))}
          </div>
          <div>
            <p className="text-lg text-text">{item.summary}</p>
            <div className="mt-4 space-y-4 text-muted">
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-2">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="border-l-4 border-teal pl-3 text-text">
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/contact?equipment=${item.slug}&intent=rental`}
                className="inline-flex justify-center rounded-full bg-lime px-5 py-3 font-semibold text-ink hover:bg-lime/90"
              >
                Request a rental quote
              </Link>
              {item.sale ? (
                <Link
                  href={`/contact?equipment=${item.slug}&intent=sale`}
                  className="inline-flex justify-center rounded-full border border-white/30 px-5 py-3 font-semibold hover:border-lime hover:text-lime"
                >
                  Ask about buying
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="font-display text-3xl font-bold">Specifications</h2>
          <p className="mt-2 max-w-3xl text-muted">
            Figures below are taken from Smart Scanning&apos;s product pages or from
            Screening Eagle&apos;s public product sheets. Where a number is not
            published, it is left off.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {item.specs.map((group) => (
              <section key={group.title} className="rounded-2xl bg-ink p-5">
                <h3 className="font-display text-2xl font-bold text-text">{group.title}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                  {group.items.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          {item.applications ? (
            <div className="mt-6 rounded-2xl bg-slate p-5">
              <h3 className="font-display text-2xl font-bold">Applications</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                {item.applications.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
      {related.length > 0 ? (
        <section className="bg-ink">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
            <h2 className="font-display text-3xl font-bold">Related equipment</h2>
            <ul className="mt-4 space-y-2">
              {related.map((other) => (
                <li key={other.slug}>
                  <Link className="font-semibold text-link hover:text-lime" href={`/equipment/${other.slug}`}>
                    {other.name}
                  </Link>
                  <span className="text-muted"> — {other.summary}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
