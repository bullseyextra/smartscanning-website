import Link from "next/link";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Tell us the job. We will match the instrument.",
  body = "When you're dealing with Smart Scanning, you're dealing with people that use this equipment day in and day out. Real people. Real experience. Real advice.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-teal-dark text-text">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
          <p className="mt-3 text-lg text-text/90">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-lime px-5 py-3 font-semibold text-ink hover:bg-lime/90"
          >
            Request a quote
          </Link>
          <a
            href={`tel:${site.phoneTel}`}
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-3 font-semibold text-text hover:border-lime hover:text-lime"
          >
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
