"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { COMPACT_DISCLAIMER } from "@/lib/copy";
import { Wordmark } from "@/components/Wordmark";

const NAV = [
  { href: "/", label: "Overview" },
  { href: "/radar", label: "MAS Radar" },
  { href: "/memos", label: "Impact Memos" },
  { href: "/mapping", label: "Policy-Mapping" },
  { href: "/beta", label: "Beta programme" },
];

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      {NAV.map((item) => {
        const path = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
        const current = item.href === "/" ? path === "/" : path === item.href || path.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? "page" : undefined}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        );
      })}
      <Link className="btn btn-small" href="/beta" onClick={onNavigate}>
        Request beta access
      </Link>
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="masthead-rule" aria-hidden="true" />
      <div className="site-header-bar">
        <Wordmark />
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav className="site-nav site-nav-desktop" aria-label="Primary">
          <NavLinks pathname={pathname} />
        </nav>
      </div>
      <div className="compact-bar">{COMPACT_DISCLAIMER}</div>
      <nav
        id="site-nav-mobile"
        className={`site-nav site-nav-mobile${open ? " open" : ""}`}
        aria-label="Primary"
        hidden={!open}
      >
        <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
      </nav>
    </header>
  );
}
