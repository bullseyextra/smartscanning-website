import { site } from "@/lib/site";

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      className="shrink-0"
      fill="none"
      stroke="#43949f"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 3.5h2.8l1.4 3.6-1.9 1.1a12.5 12.5 0 0 0 6.5 6.5l1.1-1.9 3.6 1.4V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 5 7.7 2 2 0 0 1 7 3.5z" />
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      className="shrink-0"
      fill="none"
      stroke="#43949f"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7.5 12 13l8-5.5" />
    </svg>
  );
}

export function PhoneLink({
  className = "",
  labelClassName = "",
}: {
  className?: string;
  labelClassName?: string;
}) {
  return (
    <a className={`inline-flex items-center gap-2 ${className}`} href={`tel:${site.phoneTel}`}>
      <PhoneIcon />
      <span className={labelClassName}>{site.phoneDisplay}</span>
    </a>
  );
}

export function EmailLink({
  className = "",
  labelClassName = "",
}: {
  className?: string;
  labelClassName?: string;
}) {
  return (
    <a className={`inline-flex items-center gap-2 ${className}`} href={`mailto:${site.email}`}>
      <EnvelopeIcon />
      <span className={labelClassName}>{site.email}</span>
    </a>
  );
}
