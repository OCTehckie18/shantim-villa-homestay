"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "../../config";
import styles from "./page.module.css";

const PRICE_PER_NIGHT = 8000;
const DISCOUNT_RATE = 0.10;

function BookingForm() {
  const searchParams = useSearchParams();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "4",
    specialNotes: "",
  });

  const [nights, setNights] = useState(0);
  const [total, setTotal] = useState(0);
  const [discount, setDiscount] = useState(0);

  // Pre-fill from URL params
  useEffect(() => {
    const checkin = searchParams.get("checkin");
    const checkout = searchParams.get("checkout");
    const guests = searchParams.get("guests");
    setForm((prev) => ({
      ...prev,
      ...(checkin && { checkIn: checkin }),
      ...(checkout && { checkOut: checkout }),
      ...(guests && { guests }),
    }));
  }, [searchParams]);

  // Calculate pricing
  useEffect(() => {
    if (form.checkIn && form.checkOut) {
      const diff = Math.ceil(
        (new Date(form.checkOut) - new Date(form.checkIn)) / (1000 * 60 * 60 * 24)
      );
      const n = diff > 0 ? diff : 0;
      setNights(n);
      const subtotal = n * PRICE_PER_NIGHT;
      const disc = n > 1 ? subtotal * DISCOUNT_RATE : 0;
      setDiscount(disc);
      setTotal(subtotal - disc);
    } else {
      setNights(0);
      setTotal(0);
      setDiscount(0);
    }
  }, [form.checkIn, form.checkOut]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello! I would like to book Shantim Villa Homestay.

*Guest Details:*
• Name: ${form.fullName}
• Phone: ${form.phone}
• Guests: ${form.guests}

*Stay Details:*
• Check-in: ${form.checkIn}
• Check-out: ${form.checkOut}
• Duration: ${nights} night(s)

*Pricing:*
• Rate: ₹${PRICE_PER_NIGHT.toLocaleString()}/night
${discount > 0 ? `• Multi-night discount (10%): -₹${discount.toLocaleString()}\n` : ""}• Total: ₹${total.toLocaleString()}

${form.specialNotes ? `*Special Notes:*\n${form.specialNotes}` : ""}

Please confirm availability. Thank you!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`, "_blank");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className={`container ${styles.bookingGrid}`}>
        {/* Left: Form */}
        <div className={styles.formSide}>
          {/* Guest Details */}
          <div className={styles.formSection}>
            <h3 className={styles.formSectionTitle}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Guest Details
            </h3>
            <div className={styles.formRow}>
              <div className="form-group">
                <label className="form-label">Full Name <span>*</span></label>
                <input
                  type="text"
                  name="fullName"
                  className="form-input"
                  placeholder="John Doe"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number <span>*</span></label>
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Stay Details */}
          <div className={styles.formSection}>
            <h3 className={styles.formSectionTitle}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Stay Details
            </h3>
            <div className={styles.formRow}>
              <div className="form-group">
                <label className="form-label">Check-in Date <span>*</span></label>
                <input
                  type="date"
                  name="checkIn"
                  className="form-input"
                  value={form.checkIn}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Check-out Date <span>*</span></label>
                <input
                  type="date"
                  name="checkOut"
                  className="form-input"
                  value={form.checkOut}
                  onChange={handleChange}
                  min={form.checkIn}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Number of Guests</label>
              <select
                name="guests"
                className="form-select"
                value={form.guests}
                onChange={handleChange}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Special Notes */}
          <div className={styles.formSection}>
            <h3 className={styles.formSectionTitle}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              Special Requests
            </h3>
            <div className="form-group">
              <textarea
                name="specialNotes"
                className="form-textarea"
                placeholder="Any special requests or requirements? (e.g., early check-in, extra bedding, event booking...)"
                value={form.specialNotes}
                onChange={handleChange}
                rows={4}
              />
            </div>
          </div>

          <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.11.546 4.094 1.504 5.822L0 24l6.335-1.652A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.882 0-3.674-.508-5.24-1.47l-.376-.224-3.896 1.021 1.04-3.797-.246-.39A9.726 9.726 0 0 1 2.25 12 9.75 9.75 0 1 1 12 21.75z"/></svg>
            Confirm via WhatsApp
          </button>
          <p className={styles.submitNote}>
            Your booking request will be sent via WhatsApp. Our team will confirm availability and finalize your reservation.
          </p>
        </div>

        {/* Right: Summary */}
        <div className={styles.summarySide}>
          {/* Your Stay Card */}
          <div className={styles.summaryCard}>
            <h3 className={styles.summaryTitle}>Your Stay</h3>
            <div className={styles.summaryRow}>
              <span>Accommodation</span>
              <strong>Entire 4BHK Villa</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>Duration</span>
              <strong>{nights} {nights === 1 ? "Night" : "Nights"}</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>Guests</span>
              <strong>{form.guests}</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>Price per night</span>
              <strong>₹{PRICE_PER_NIGHT.toLocaleString()}</strong>
            </div>
            {discount > 0 && (
              <div className={`${styles.summaryRow} ${styles.discountRow}`}>
                <span>Multi-night discount (10%)</span>
                <strong>-₹{discount.toLocaleString()}</strong>
              </div>
            )}
            <div className={styles.summaryDivider} />
            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
              <span>Total Amount</span>
              <strong>₹{total.toLocaleString()}</strong>
            </div>
          </div>

          {/* Why Book Direct */}
          <div className={styles.whyBookCard}>
            <h3>Why Book Direct?</h3>
            <ul>
              {[
                "Best price guaranteed",
                "No hidden booking fees",
                "Final confirmation via WhatsApp",
                "Priority room assignment",
                "Flexible cancellation",
              ].map((item) => (
                <li key={item}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* House Rules Preview */}
          <div className={styles.rulesCard}>
            <h3>Key House Rules</h3>
            <ul>
              {[
                "Check-out by 11:00 AM",
                "No smoking inside the property",
                "Gate closes at 11:00 PM",
                "Please conserve energy",
                "Handle furniture & appliances with care",
              ].map((rule) => (
                <li key={rule}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </form>
  );
}

export default function BookingPage() {
  return (
    <>
      <section className="page-banner">
        <h1>Complete Your Booking</h1>
        <p>Secure your stay in just a few clicks. No hidden fees.</p>
      </section>

      <section className={`section ${styles.booking}`}>
        <Suspense fallback={<div className="container" style={{ textAlign: "center", padding: "4rem 0" }}>Loading booking form...</div>}>
          <BookingForm />
        </Suspense>
      </section>
    </>
  );
}
