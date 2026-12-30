import Link from "next/link";

export function Wordmark({ compact = false, tone = "light" }: { compact?: boolean; tone?: "dark" | "light" }) {
  const markFill = tone === "light" ? "#f4f7fb" : "#071525";
  const letterFill = tone === "light" ? "#071525" : "#f4f7fb";
  return (
    <Link href="/" className={`wordmark wordmark-${tone}`} aria-label="MAS RegTech Policy-Mapping home">
      <svg className="wordmark-mark" viewBox="0 0 36 36" aria-hidden="true">
        <rect x="1.25" y="1.25" width="33.5" height="33.5" rx="4" fill={markFill} />
        <path
          d="M10 25.5V11.2h3.1l4.9 8.4 4.9-8.4H26v14.3h-2.7v-9.4l-4.4 7.5h-1.8l-4.4-7.5v9.4H10z"
          fill={letterFill}
        />
        <path d="M10 28.2h16" stroke="#e0b84d" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="wordmark-text">
        <span className="wordmark-name">MAS RegTech</span>
        {!compact ? <span className="wordmark-sub">Policy-Mapping</span> : null}
      </span>
    </Link>
  );
}
