import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-charcoal text-muted">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <Image
            src="/images/logo.png"
            alt="Smart Scanning"
            width={2072}
            height={450}
            className="h-12 w-auto bg-transparent"
          />
          <p className="mt-4 max-w-md">
            Canada&apos;s exclusive source for authorized Proceq NDT rentals. The full
            lineup is available to rent or buy. Where you need it. When you need it.
          </p>
          <address className="mt-4 not-italic">
            {site.street}
            <br />
            {site.city} {site.region} {site.postalCode}
          </address>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-text">Explore</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link className="hover:text-lime" href="/rentals">
                Rentals
              </Link>
            </li>
            <li>
              <Link className="hover:text-lime" href="/sales">
                Sales
              </Link>
            </li>
            <li>
              <Link className="hover:text-lime" href="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="hover:text-lime" href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-text">Contact</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a className="hover:text-lime" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="hover:text-lime" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="hover:text-lime" href={site.youtube}>
                YouTube @SmartScanningCanada
              </a>
            </li>
            <li>
              <a className="hover:text-lime" href={site.structureScan}>
                Structure Scan Inc.
              </a>
            </li>
            <li>
              <a className="hover:text-lime" href={site.mb1call}>
                MB1Call
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm md:px-6">
          © 2026 Smart Scanning Canada. Proceq is a Screening Eagle brand.
        </p>
      </div>
    </footer>
  );
}
