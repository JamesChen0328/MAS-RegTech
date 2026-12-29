import Link from "next/link";

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="wordmark" aria-label="MAS RegTech Policy-Mapping home">
      <svg className="wordmark-mark" viewBox="0 0 36 36" aria-hidden="true">
        <rect x="1.25" y="1.25" width="33.5" height="33.5" rx="5" fill="#0f2340" />
        <path
          d="M10 25.5V11.2h3.1l4.9 8.4 4.9-8.4H26v14.3h-2.7v-9.4l-4.4 7.5h-1.8l-4.4-7.5v9.4H10z"
          fill="#f7f4ee"
        />
        <path d="M10 28.2h16" stroke="#c4a46a" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="wordmark-text">
        <span className="wordmark-name">MAS RegTech</span>
        {!compact ? <span className="wordmark-sub">Policy-Mapping</span> : null}
      </span>
    </Link>
  );
}
