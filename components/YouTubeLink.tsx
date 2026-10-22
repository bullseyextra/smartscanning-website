import { site } from "@/lib/site";

export function YouTubeLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.youtube}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Smart Scanning Canada on YouTube"
      className={`inline-flex rounded-sm align-middle ${className}`}
    >
      <svg viewBox="0 0 24 17" width="32" height="23" aria-hidden="true">
        <path
          fill="#FF0000"
          d="M23.5 2.7A3 3 0 0 0 21.4.6C19.5 0 12 0 12 0S4.5 0 2.6.6A3 3 0 0 0 .5 2.7 31 31 0 0 0 0 8.5a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1C4.5 17 12 17 12 17s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-5.8 31 31 0 0 0-.5-5.8z"
        />
        <path fill="#fff" d="M9.6 12.2V4.8L15.8 8.5 9.6 12.2z" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
