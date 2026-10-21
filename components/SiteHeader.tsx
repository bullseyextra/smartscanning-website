"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "/rentals", label: "Rentals" },
  { href: "/sales", label: "Sales" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="hidden bg-charcoal text-sm text-muted md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2">
          <p>Built for Professionals · Rent or buy the full Proceq lineup, Canada-wide</p>
          <p>
            <a className="text-link hover:text-lime" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
            <span className="px-2 text-steel" aria-hidden="true">
              |
            </span>
            <a className="text-link hover:text-lime" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="shrink-0 bg-transparent" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="Smart Scanning — Built for Professionals"
            width={2072}
            height={450}
            priority
            className="h-11 w-auto bg-transparent md:h-14"
          />
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-semibold text-text hover:text-lime"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact?intent=rental"
            className="rounded-full bg-lime px-4 py-2 font-semibold text-ink hover:bg-lime/90"
          >
            Request a quote
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex items-center rounded-md border border-white/20 px-3 py-2 font-semibold text-text md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-white/10 bg-charcoal md:hidden" aria-label="Mobile">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            <li>
              <Link href="/" className="block py-3 font-semibold" onClick={() => setOpen(false)}>
                Home
              </Link>
            </li>
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 font-semibold"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="py-3 text-link">
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
