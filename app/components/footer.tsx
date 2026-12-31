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
          <p>Together, we create a brighter tomorrow.</p>
        </div>
        <div className="footer-column">
          <strong>Explore</strong>
          <Link href="/about">About Oasis</Link>
          <Link href="/services">What we do</Link>
          <Link href="/services/children-youth">Children &amp; youth</Link>
          <Link href="/services/adults">Adults</Link>
          <Link href="/services/families">Families</Link>
        </div>
        <div className="footer-column">
          <strong>Connect</strong>
          <Link href="/contact">Contact</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/group-care">Group Care</Link>
          <Link href="/respite-care">Respite Care</Link>
          <Link href="/transportation-services">Transportation</Link>
          <Link href="/supervised-transportation">Supervised transportation</Link>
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
          <small>Referrals and enquiries welcome</small>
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
