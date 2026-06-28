import { siteConfig } from "../../config";
import styles from "./page.module.css";

export const metadata = {
  title: "Contact & Location — Shantim Villa Homestay",
  description: `Get in touch with Shantim Villa Homestay. Located at Joymati Nagar, Pandu, Guwahati, Assam. Call ${siteConfig.contact.phone1} or ${siteConfig.contact.phone2}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="page-banner">
        <h1>Contact & Location</h1>
        <p>We&apos;re here to help. Reach out anytime.</p>
      </section>

      <section className={`section ${styles.contact}`}>
        <div className={`container ${styles.contactGrid}`}>
          {/* Left: Contact cards */}
          <div className={styles.contactCards}>
            {/* Reservations */}
            <div className={styles.contactCard}>
              <div className={styles.cardIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3>Reservations</h3>
              <p className={styles.cardSubtext}>Available 24/7 for bookings & queries</p>
              <div className={styles.phoneNumbers}>
                <a href={`tel:${siteConfig.contact.phone1Plain}`} className={styles.phoneNumber}>{siteConfig.contact.phone1}</a>
                <a href={`tel:${siteConfig.contact.phone2Plain}`} className={styles.phoneNumber}>{siteConfig.contact.phone2}</a>
              </div>
              <a href={`tel:${siteConfig.contact.phone1Plain}`} className="btn btn-outline">
                Call Now
              </a>
            </div>

            {/* WhatsApp */}
            <div className={styles.contactCard}>
              <div className={`${styles.cardIcon} ${styles.cardIconWhatsapp}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-whatsapp)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
              </div>
              <h3>WhatsApp</h3>
              <p className={styles.cardSubtext}>Quick responses & instant confirmations</p>
              <div className={styles.whatsappButtons}>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  Chat on WhatsApp
                </a>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber2}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-outline ${styles.secondaryWa}`}
                >
                  Alternate: {siteConfig.contact.phone2}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className={styles.contactCard}>
              <div className={styles.cardIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h3>Email</h3>
              <p className={styles.cardSubtext}>For detailed enquiries and group bookings</p>
              <a href={`mailto:${siteConfig.contact.email}`} className={styles.emailLink}>
                {siteConfig.contact.email}
              </a>
            </div>

            {/* Address */}
            <div className={styles.contactCard}>
              <div className={styles.cardIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3>Our Location</h3>
              <p className={styles.cardSubtext}>
                Joymati Nagar, Pandu<br />
                Guwahati, Assam - 781012
              </p>
              <a
                href="https://www.google.com/maps/search/Joymati+Nagar+Pandu+Guwahati+Assam+781012"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* Right: Map */}
          <div className={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3581.6!2d91.68!3d26.17!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sJoymati%20Nagar%2C%20Pandu%2C%20Guwahati%2C%20Assam%20781012!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: "var(--radius-lg)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shantim Villa Homestay Location"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={`section ${styles.faq}`}>
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <div className="section-divider"><span>✦</span></div>
          </div>

          <div className={styles.faqGrid}>
            {[
              { q: "What is the check-in and check-out time?", a: "Check-in is flexible (contact us to arrange). Check-out time is 11:00 AM. Early check-in is subject to availability." },
              { q: "Is parking available?", a: "Yes, we offer free covered parking for cars and two-wheelers within the villa premises." },
              { q: "Is smoking allowed inside the villa?", a: "No, smoking is strictly prohibited inside the property. Please use designated outdoor areas if required." },
              { q: "Can I host a small gathering or event?", a: "Yes! We offer event packages starting at ₹7,000 for the hall, kitchen, and toilets. Bedroom access is available at an additional ₹2,000 per bedroom. Prior approval from management is required." },
              { q: "Is the villa suitable for families with children?", a: "Absolutely! The villa is family-friendly with spacious rooms, a fully equipped kitchen, and a secure environment. The gate closes at 11:00 PM for safety." },
              { q: "Do you offer discounts for longer stays?", a: "Yes, we offer a 10% discount on bookings exceeding a single night stay." },
            ].map((item, i) => (
              <div key={i} className={styles.faqItem}>
                <h4>{item.q}</h4>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
