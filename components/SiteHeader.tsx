"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EmailLink, PhoneLink } from "@/components/ContactMarks";

const links = [
  { href: "/rentals", label: "Rentals" },
  { href: "/sales", label: "Sales" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const contactClass = "text-sm text-muted hover:text-lime";
const contactLabelClass = "max-xl:sr-only";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 lg:px-6">
        <Link href="/" className="shrink-0 bg-transparent" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="Smart Scanning — Built for Professionals"
            width={2072}
            height={450}
            priority
            className="h-11 w-auto bg-transparent lg:h-12"
          />
        </Link>
        <nav
          className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-5"
          aria-label="Primary"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-semibold text-text hover:text-lime"
            >
              {link.label}
            </Link>
          ))}
          <PhoneLink className={contactClass} labelClassName={contactLabelClass} />
          <EmailLink className={contactClass} labelClassName={contactLabelClass} />
          <Link
            href="/contact?intent=rental"
            className="shrink-0 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink hover:bg-lime/90"
          >
            Request a quote
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex items-center rounded-md border border-white/20 px-3 py-2 font-semibold text-text lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-charcoal lg:hidden"
          aria-label="Mobile"
        >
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
            <li className="py-3">
              <PhoneLink className="text-link hover:text-lime" />
            </li>
            <li className="py-3">
              <EmailLink className="text-link hover:text-lime" />
            </li>
            <li className="py-3">
              <Link
                href="/contact?intent=rental"
                className="inline-flex rounded-full bg-lime px-4 py-2 font-semibold text-ink"
                onClick={() => setOpen(false)}
              >
                Request a quote
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
