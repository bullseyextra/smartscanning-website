import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-3xl px-4 py-24 md:px-6">
        <h1 className="font-display text-4xl font-bold">Page not found</h1>
        <p className="mt-4 text-lg text-muted">
          That address is not in the Smart Scanning catalog.
        </p>
        <Link href="/" className="mt-6 inline-flex font-semibold text-link hover:text-lime">
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
