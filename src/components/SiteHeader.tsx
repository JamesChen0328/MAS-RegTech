"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { COMPACT_DISCLAIMER } from "@/lib/copy";
import { Wordmark } from "@/components/Wordmark";

type NavItem = { href: string; label: string };
type NavGroup = { id: string; label: string; items: NavItem[] };

const GROUPS: NavGroup[] = [
  {
    id: "product",
    label: "Product",
    items: [
      { href: "/radar", label: "MAS Radar" },
      { href: "/memos", label: "Impact Memos" },
      { href: "/mapping", label: "Policy-Mapping" },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    items: [
      { href: "/insights", label: "Snapshot charts" },
      { href: "/how-it-works", label: "How it works" },
    ],
  },
  {
    id: "about",
    label: "About",
    items: [{ href: "/methodology", label: "Methodology and sources" }],
  },
];

function normalizePath(pathname: string) {
  return pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
}

function isCurrent(pathname: string, href: string) {
  const path = normalizePath(pathname);
  return href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
}

function NavDropdown({
  group,
  pathname,
  onNavigate,
}: {
  group: NavGroup;
  pathname: string;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const active = group.items.some((item) => isCurrent(pathname, item.href));

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent | TouchEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`nav-group${open ? " open" : ""}`} ref={rootRef}>
      <button
        type="button"
        className="nav-group-toggle"
        aria-expanded={open}
        aria-controls={menuId}
        aria-current={active ? "true" : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        {group.label}
      </button>
      <div id={menuId} className="nav-menu" hidden={!open}>
        {group.items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      <Link href="/" aria-current={isCurrent(pathname, "/") ? "page" : undefined} onClick={onNavigate}>
        Overview
      </Link>
      {GROUPS.map((group) => (
        <NavDropdown key={group.id} group={group} pathname={pathname} onNavigate={onNavigate} />
      ))}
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
