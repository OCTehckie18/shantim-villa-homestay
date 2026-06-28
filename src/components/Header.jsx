"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "../config";
import styles from "./Header.module.css";

const navLinks = [
  { href: "/", label: "Overview" },
  { href: "/rooms", label: "Rooms" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      {/* Top info bar */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.topBarLeft}>
            <a href={`tel:${siteConfig.contact.phone1Plain}`} className={styles.topBarLink}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              {siteConfig.contact.phone1}
            </a>
            <span className={styles.topBarSep}>|</span>
            <a href={`tel:${siteConfig.contact.phone2Plain}`} className={styles.topBarLink}>
              {siteConfig.contact.phone2}
            </a>
          </div>
          <div className={styles.topBarRight}>
            <a href={`mailto:${siteConfig.contact.email}`} className={styles.topBarLink}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className={styles.nav}>
        <div className={`container ${styles.navInner}`}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                <path d="M20 4L4 18h4v16h10v-10h4v10h10V18h4L20 4z" fill="var(--color-accent)" stroke="var(--color-primary)" strokeWidth="1.5"/>
                <rect x="17" y="22" width="6" height="8" rx="1" fill="var(--color-primary)" opacity="0.6"/>
                <circle cx="20" cy="14" r="2.5" fill="var(--color-primary)" opacity="0.5"/>
              </svg>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoName}>Shantim Villa</span>
              <span className={styles.logoSub}>HOMESTAY</span>
            </div>
          </Link>

          <div className={styles.navLinks}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${pathname === link.href ? styles.navLinkActive : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link href="/booking" className={`btn btn-primary ${styles.bookBtn}`}>
            Book Now
          </Link>

          {/* Mobile hamburger */}
          <button
            className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ""}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && <div className={styles.overlay} onClick={() => setMobileOpen(false)} />}

      {/* Mobile drawer */}
      <div className={`${styles.mobileDrawer} ${mobileOpen ? styles.mobileDrawerOpen : ""}`}>
        <div className={styles.mobileDrawerHeader}>
          <div className={styles.logoText}>
            <span className={styles.logoName}>Shantim Villa</span>
            <span className={styles.logoSub}>HOMESTAY</span>
          </div>
        </div>
        <div className={styles.mobileDrawerLinks}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.mobileLink} ${pathname === link.href ? styles.mobileLinkActive : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            className={`btn btn-primary ${styles.mobileBookBtn}`}
            onClick={() => setMobileOpen(false)}
          >
            Book Now
          </Link>
        </div>
        <div className={styles.mobileDrawerFooter}>
          <a href={`tel:${siteConfig.contact.phone1Plain}`}>{siteConfig.contact.phone1}</a>
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
        </div>
      </div>
    </header>
  );
}
