"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["About Us", "/about"],
] as const;

const serviceGroups = [
  ["Children & Youth", "/services/children-youth"],
  ["Adults", "/services/adults"],
  ["Families", "/services/families"],
  ["Respite Care", "/respite-care"],
  ["Transportation Services", "/transportation-services"],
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
              className={`nav-dropdown-toggle${pathname.startsWith("/services") || pathname === "/group-care" || pathname === "/foster-care" || pathname === "/family-support" || pathname === "/family-reunification" || pathname === "/respite-care" || pathname === "/transportation-services" || pathname === "/supervised-transportation" ? " is-active" : ""}`}
              type="button"
              aria-haspopup="true"
            >
              Our Services <span className="nav-dropdown-chevron" aria-hidden="true">⌄</span>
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
              <span className="nav-dropdown-divider" />
              <Link href="/services" onClick={() => setOpen(false)}>View all services <span>→</span></Link>
            </div>
          </div>
          <Link
            className={pathname === "/careers" ? "is-active" : undefined}
            aria-current={pathname === "/careers" ? "page" : undefined}
            href="/careers"
            onClick={() => setOpen(false)}
          >
            Careers
          </Link>
          <Link
            className={`nav-mobile-contact${pathname === "/contact" ? " is-active" : ""}`}
            aria-current={pathname === "/contact" ? "page" : undefined}
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Contact Us <span>↗</span>
          </Link>
        </nav>
        <Link className="nav-cta" href="/contact">
          Contact Us <span>↗</span>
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
