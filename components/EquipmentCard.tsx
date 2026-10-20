import Image from "next/image";
import Link from "next/link";
import type { Equipment } from "@/lib/equipment";

export function EquipmentCard({ item }: { item: Equipment }) {
  const image = item.images[0];
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink">
      <Link href={`/equipment/${item.slug}`} className="block bg-slate">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="aspect-[4/3] w-full object-contain p-4"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-semibold tracking-wide text-lime uppercase">
          {item.category}
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-text">
          <Link href={`/equipment/${item.slug}`} className="hover:text-link">
            {item.name}
          </Link>
        </h2>
        <p className="mt-2 flex-1 text-muted">{item.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {item.rental ? (
            <li className="rounded-full border border-teal/50 px-3 py-1 text-sm text-link">
              Rent
            </li>
          ) : null}
          {item.sale ? (
            <li className="rounded-full border border-lime/50 px-3 py-1 text-sm text-lime">
              Sale
            </li>
          ) : null}
        </ul>
        <Link
          href={`/equipment/${item.slug}`}
          className="mt-4 inline-flex font-semibold text-link hover:text-lime"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
