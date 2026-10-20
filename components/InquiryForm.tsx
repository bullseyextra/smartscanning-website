"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { equipment } from "@/lib/equipment";
import { site } from "@/lib/site";

const intents = [
  { value: "rental", label: "Rental quote" },
  { value: "sale", label: "Sales inquiry" },
  { value: "training", label: "Training and guidance" },
  { value: "general", label: "General question" },
] as const;

export function InquiryForm() {
  const params = useSearchParams();
  const initialIntent = intents.some((item) => item.value === params.get("intent"))
    ? (params.get("intent") as (typeof intents)[number]["value"])
    : "rental";
  const initialEquipment = equipment.some((item) => item.slug === params.get("equipment"))
    ? params.get("equipment") ?? ""
    : "";

  const [error, setError] = useState("");

  const defaultIntent = useMemo(() => initialIntent, [initialIntent]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setError("Name, email, and a short description of the job are required.");
      return;
    }
    setError("");
    const intent = String(form.get("intent") ?? "rental");
    const intentLabel = intents.find((item) => item.value === intent)?.label ?? intent;
    const unit = equipment.find((item) => item.slug === String(form.get("equipment")));
    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${String(form.get("phone") ?? "").trim() || "—"}`,
      `Company: ${String(form.get("company") ?? "").trim() || "—"}`,
      `Inquiry: ${intentLabel}`,
      `Equipment: ${unit?.name ?? "Not sure yet"}`,
      `Project location: ${String(form.get("location") ?? "").trim() || "—"}`,
      `Dates needed: ${String(form.get("dates") ?? "").trim() || "—"}`,
      "",
      message,
    ];
    const subject = `${intentLabel}${unit ? ` — ${unit.name}` : ""}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <p className="text-muted">
        This opens your email program with the inquiry addressed to {site.email}. The
        website does not store the form or take payment.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 font-semibold">
          Name
          <input
            name="name"
            autoComplete="name"
            required
            className="rounded-lg border border-white/15 bg-ink px-3 py-2 font-normal text-text"
          />
        </label>
        <label className="grid gap-1 font-semibold">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="rounded-lg border border-white/15 bg-ink px-3 py-2 font-normal text-text"
          />
        </label>
        <label className="grid gap-1 font-semibold">
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className="rounded-lg border border-white/15 bg-ink px-3 py-2 font-normal text-text"
          />
        </label>
        <label className="grid gap-1 font-semibold">
          Company
          <input
            name="company"
            autoComplete="organization"
            className="rounded-lg border border-white/15 bg-ink px-3 py-2 font-normal text-text"
          />
        </label>
      </div>
      <fieldset className="grid gap-2">
        <legend className="font-semibold">What do you need?</legend>
        <div className="flex flex-wrap gap-3">
          {intents.map((intent) => (
            <label key={intent.value} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="intent"
                value={intent.value}
                defaultChecked={defaultIntent === intent.value}
              />
              {intent.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="grid gap-1 font-semibold">
        Equipment
        <select
          name="equipment"
          defaultValue={initialEquipment}
          className="rounded-lg border border-white/15 bg-ink px-3 py-2 font-normal text-text"
        >
          <option value="">Not sure yet</option>
          {equipment.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
              {item.sale ? "" : " (rental)"}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 font-semibold">
          Project location
          <input
            name="location"
            className="rounded-lg border border-white/15 bg-ink px-3 py-2 font-normal text-text"
          />
        </label>
        <label className="grid gap-1 font-semibold">
          Dates needed
          <input
            name="dates"
            className="rounded-lg border border-white/15 bg-ink px-3 py-2 font-normal text-text"
          />
        </label>
      </div>
      <label className="grid gap-1 font-semibold">
        Job details
        <textarea
          name="message"
          required
          rows={6}
          className="rounded-lg border border-white/15 bg-ink px-3 py-2 font-normal text-text"
        />
      </label>
      {error ? (
        <p role="alert" className="font-semibold text-lime">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        className="inline-flex w-fit rounded-full bg-lime px-5 py-3 font-semibold text-ink hover:bg-lime/90"
      >
        Email this inquiry
      </button>
    </form>
  );
}
