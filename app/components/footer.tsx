import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand-block">
          <Link className="brand brand-footer" href="/">
            <img
              className="brand-logo"
              src="/brand/oasis-full.png"
              alt="Oasis Care Services"
            />
          </Link>
          <p>Care that makes room for life.</p>
        </div>
        <div className="footer-column">
          <strong>Explore</strong>
          <Link href="/about">Our story</Link>
          <Link href="/services">Services</Link>
          <Link href="/programs">Programs</Link>
          <Link href="/careers">Careers</Link>
        </div>
        <div className="footer-column">
          <strong>Connect</strong>
          <Link href="/resources">Resources</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/programs">Children&apos;s support</Link>
          <Link href="/admin">Admin dashboard</Link>
          <a
            href="https://liv-oasis.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            LIV-Oasis Portal ↗
          </a>
        </div>
        <div className="footer-contact">
          <strong>Edmonton, Alberta</strong>
          <a href="tel:+17802891187">+1 780 289 1187</a>
          <a href="mailto:info@oasiscareservices.ca">
            info@oasiscareservices.ca
          </a>
          <small>Monday–Friday · 9:00 am–5:00 pm</small>
        </div>
      </div>
      <div className="land-note">
        We acknowledge that we are on Treaty 6 territory and honour the First
        Nations, Métis and Inuit peoples who have cared for this land across
        generations.
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Oasis Care Services</span>
        <span>Made for people, families, and everyday life.</span>
      </div>
    </footer>
  );
}
