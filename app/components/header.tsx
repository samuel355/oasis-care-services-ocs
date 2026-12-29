"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
] as const;

const serviceGroups = [
  ["Services for Children & Youth", "/services/children-youth"],
  ["Services for Adults", "/services/adults"],
  ["Services for Families", "/services/families"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="topbar">
      <div className="nav-wrap">
        <Link
          className="brand"
          href="/"
          aria-label="Oasis Care Services home"
          onClick={() => setOpen(false)}
        >
          <picture className="brand-logo-wrap">
            <source
              media="(max-width: 720px)"
              srcSet="/brand/oasis-logo-s.png"
            />
            <img
              className="brand-logo"
              src="/brand/oasis-full.png"
              alt="Oasis Care Services"
            />
          </picture>
        </Link>
        <nav
          className={`nav-links${open ? " is-open" : ""}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => (
            <Link
              className={pathname === href ? "is-active" : undefined}
              aria-current={pathname === href ? "page" : undefined}
              key={href}
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <div className="nav-dropdown">
            <button
              className={`nav-dropdown-toggle${pathname.startsWith("/services") || pathname === "/group-care" || pathname === "/respite-care" || pathname === "/transportation-services" || pathname === "/supervised-transportation" ? " is-active" : ""}`}
              type="button"
              aria-haspopup="true"
            >
              Services <span className="nav-dropdown-chevron" aria-hidden="true">⌄</span>
            </button>
            <div className="nav-dropdown-menu">
              {serviceGroups.map(([label, href]) => (
                <Link
                  className={pathname === href ? "is-active" : undefined}
                  aria-current={pathname === href ? "page" : undefined}
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <Link
                className={pathname === "/supervised-transportation" ? "is-active" : undefined}
                aria-current={pathname === "/supervised-transportation" ? "page" : undefined}
                href="/supervised-transportation"
                onClick={() => setOpen(false)}
              >
                Supervised Transportation &amp; Child Transfers
              </Link>
              <span className="nav-dropdown-divider" />
              <Link href="/services" onClick={() => setOpen(false)}>View all three services <span>→</span></Link>
            </div>
          </div>
          <Link
            className={`nav-mobile-contact${pathname === "/contact" ? " is-active" : ""}`}
            aria-current={pathname === "/contact" ? "page" : undefined}
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Let&apos;s talk <span>↗</span>
          </Link>
        </nav>
        <Link className="nav-cta" href="/contact">
          Let&apos;s talk <span>↗</span>
        </Link>
        <button
          className={`menu-toggle${open ? " is-open" : ""}`}
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <b className="menu-icon" aria-hidden="true">
            <i />
            <i />
            <i />
          </b>
        </button>
      </div>
    </header>
  );
}
