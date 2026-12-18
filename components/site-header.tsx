"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { primaryNav, signInUrl, signUpUrl } from "@/lib/site";
import { Mark } from "./mark";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 960px)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header" data-open={open ? "true" : "false"}>
      <div className="container site-header__bar">
        <Link href="/" className="brand" aria-label="Helioforge home">
          <Mark size={34} />
          <span className="brand__name">Helioforge</span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__actions">
          <a href={signInUrl} className="link-quiet">
            Sign in
          </a>
          <a href={signUpUrl} className="btn btn--primary btn--sm">
            Start free
          </a>
        </div>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  onClick={() => setOpen(false)}
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                onClick={() => setOpen(false)}
                href="/contact"
                aria-current={isCurrent("/contact") ? "page" : undefined}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div className="mobile-menu__actions">
          <a href={signUpUrl} className="btn btn--primary">
            Start your store free
          </a>
          <a href={signInUrl} className="btn btn--ghost">
            Sign in
          </a>
        </div>
      </div>
    </header>
  );
}
