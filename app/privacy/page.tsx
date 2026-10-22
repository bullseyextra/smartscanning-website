import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Smart Scanning Canada handles personal information sent by the quote form or by email, in line with PIPEDA.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | Smart Scanning Canada",
    description:
      "What Smart Scanning collects from inquiries, how it is used, and how to ask for access or a correction.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <p className="font-display text-sm font-bold tracking-[0.18em] text-lime uppercase">
            Privacy
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-muted">Last updated October 22, 2026.</p>
        </div>
      </section>
      <section className="bg-ink">
        <div className="mx-auto max-w-3xl space-y-8 px-4 py-14 text-lg text-muted md:px-6">
          <p>
            Smart Scanning Canada is based in Winnipeg, Manitoba. This page explains how
            we handle personal information when you ask about renting or buying
            equipment, or when you email us. It is written to line up with the Personal
            Information Protection and Electronic Documents Act (PIPEDA).
          </p>
          <div>
            <h2 className="font-display text-3xl font-bold text-text">What we collect</h2>
            <p className="mt-3">
              The quote form on this website does not save your answers on the site. It
              opens your email program with a message addressed to {site.email}. If you
              send that message, or if you email or call us yourself, we receive the
              details you choose to include. That is usually:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              <li>your name</li>
              <li>your company</li>
              <li>your email address</li>
              <li>your phone number</li>
              <li>your message</li>
              <li>whether you want to rent or buy, and which instrument you asked about</li>
              <li>a project location or dates, if you added them</li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-text">How we use it</h2>
            <p className="mt-3">
              We use that information to answer your inquiry, prepare a rental or
              purchase quote, arrange delivery or training, and keep ordinary business
              records of that conversation. We do not sell personal information, and we
              do not use it for advertising lists.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-text">Hosting</h2>
            <p className="mt-3">
              The website is hosted by Vercel. Vercel may keep ordinary technical logs,
              such as an IP address and the page that was requested, so the site can run
              and stay available. This site does not use analytics tools, advertising
              cookies, or a customer database of its own.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-text">How long we keep it</h2>
            <p className="mt-3">
              Email we receive is kept for as long as we need it to answer you, complete
              a rental or sale, and meet ordinary business and legal record-keeping.
              After that, we delete it or remove the details that identify you.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-text">Access and corrections</h2>
            <p className="mt-3">
              You can ask what personal information we hold about you, ask for a copy, or
              ask us to correct it. Email {site.email} or call {site.phoneDisplay}. We
              will respond within a reasonable time. If you are not satisfied with our
              answer, you can contact the Office of the Privacy Commissioner of Canada.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-text">Contact</h2>
            <address className="mt-3 not-italic">
              Smart Scanning Canada
              <br />
              {site.street}
              <br />
              {site.city} {site.region} {site.postalCode}
              <br />
              <a className="text-link hover:text-lime" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <br />
              <a className="text-link hover:text-lime" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
            </address>
          </div>
        </div>
      </section>
    </>
  );
}
