import Link from "next/link";
import { siteConfig } from "../config";
import styles from "./Footer.module.css";

const quickLinks = [
  { href: "/", label: "Overview" },
  { href: "/rooms", label: "Our Rooms" },
  { href: "/gallery", label: "Photo Gallery" },
  { href: "/contact", label: "Contact Us" },
  { href: "/booking", label: "Book Now" },
];

const information = [
  { label: "Check-out: 11:00 AM" },
  { label: "Gate closes: 11:00 PM" },
  { label: "Tariff: ₹8,000/day" },
  { label: "10% off multi-night stays" },
  { label: "Max 8 guests" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <div className={`container ${styles.footerGrid}`}>
          {/* About */}
          <div className={styles.footerCol}>
            <div className={styles.footerLogo}>
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
                <path d="M20 4L4 18h4v16h10v-10h4v10h10V18h4L20 4z" fill="var(--color-accent)" stroke="var(--color-accent-light)" strokeWidth="1"/>
              </svg>
              <div>
                <div className={styles.footerLogoName}>Shantim Villa</div>
                <div className={styles.footerLogoSub}>HOMESTAY</div>
              </div>
            </div>
            <p className={styles.footerAbout}>
              A fully furnished 4BHK AC homestay in the heart of Guwahati.
              Experience warm hospitality, modern amenities, and a peaceful stay close to the city.
            </p>
            <div className={styles.tagline}>
              Relax • Unwind • Feel at Home
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.footerCol}>
            <h4 className={styles.footerHeading}>Explore</h4>
            <ul className={styles.footerLinks}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div className={styles.footerCol}>
            <h4 className={styles.footerHeading}>Information</h4>
            <ul className={styles.footerLinks}>
              {information.map((item, i) => (
                <li key={i} className={styles.footerInfoItem}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.footerCol}>
            <h4 className={styles.footerHeading}>Contact</h4>
            <div className={styles.contactItems}>
              <div className={styles.contactItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <div>
                  <span>Joymati Nagar, Pandu</span>
                  <span>Guwahati, Assam - 781012</span>
                </div>
              </div>
              <div className={styles.contactItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <div>
                  <a href={`tel:${siteConfig.contact.phone1Plain}`}>{siteConfig.contact.phone1}</a>
                  <a href={`tel:${siteConfig.contact.phone2Plain}`}>{siteConfig.contact.phone2}</a>
                </div>
              </div>
              <div className={styles.contactItem}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.footerBottom}>
        <div className={`container ${styles.footerBottomInner}`}>
          <p>© {currentYear} Shantim Villa Homestay. All rights reserved.</p>
          <div className={styles.footerBottomLinks}>
            <span>Privacy Policy</span>
            <span className={styles.sep}>•</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
