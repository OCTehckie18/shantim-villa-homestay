"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../config";
import styles from "./page.module.css";

const heroSlides = [
  { src: "/images/main-entrance-view.jpeg", label: "Main Entrance" },
  { src: "/images/living.jpeg", label: "Spacious Living Area" },
  { src: "/images/kitchen.jpeg", label: "Fully Equipped Kitchen" },
  { src: "/images/room-view.jpeg", label: "Cozy Interiors" },
];

const services = [
  { icon: "wifi", label: "Free WiFi", desc: "High-speed internet" },
  { icon: "car", label: "Free Parking", desc: "Covered parking space" },
  { icon: "snowflake", label: "AC Rooms", desc: "All rooms air-conditioned" },
  { icon: "clock", label: "24/7 Service", desc: "Round the clock support" },
  { icon: "coffee", label: "Kitchen Access", desc: "Fully equipped kitchen" },
  { icon: "tv", label: "Smart TV", desc: "Entertainment systems" },
  { icon: "shield", label: "Clean & Safe", desc: "Sanitized & secure" },
  { icon: "home", label: "Fully Furnished", desc: "Premium furnishings" },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Delhi",
    text: "Wonderful stay! The villa was spacious, clean, and had all modern amenities. The location is very convenient — close to Kamakhya Temple and the city center. Highly recommended for families!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    location: "Kolkata",
    text: "We booked the entire villa for a family gathering and it was perfect. The kitchen was well-equipped, the rooms were comfortable, and the hosts were very hospitable. Great value for money.",
    rating: 5,
  },
  {
    name: "Ankit Borah",
    location: "Guwahati",
    text: "Used the villa for a small family event. The hall was spacious enough and the hosts were accommodating with our requirements. The neighbourhood is peaceful and parking was convenient.",
    rating: 4,
  },
];

const ServiceIcon = ({ name }) => {
  const icons = {
    wifi: <><circle cx="12" cy="18" r="1.5" fill="currentColor"/><path d="M8.5 14.5a5 5 0 0 1 7 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M5 11a9 9 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    car: <><rect x="1" y="12" width="22" height="7" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M5 12V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="7.5" cy="19" r="1.5" fill="currentColor"/><circle cx="16.5" cy="19" r="1.5" fill="currentColor"/></>,
    snowflake: <><line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="2"/><line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2"/><line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2"/><line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" strokeWidth="2"/></>,
    clock: <><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/><polyline points="12 6 12 12 16 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    coffee: <><path d="M18 8h1a4 4 0 0 1 0 8h-1" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" fill="none" stroke="currentColor" strokeWidth="2"/><line x1="6" y1="1" x2="6" y2="4" stroke="currentColor" strokeWidth="2"/><line x1="10" y1="1" x2="10" y2="4" stroke="currentColor" strokeWidth="2"/><line x1="14" y1="1" x2="14" y2="4" stroke="currentColor" strokeWidth="2"/></>,
    tv: <><rect x="2" y="3" width="20" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2"/><line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" stroke="currentColor" strokeWidth="2"/><polyline points="9 12 11 14 15 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></>,
    home: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" strokeWidth="2"/><polyline points="9 22 9 12 15 12 15 22" fill="none" stroke="currentColor" strokeWidth="2"/></>,
  };
  return <svg width="28" height="28" viewBox="0 0 24 24" className={styles.serviceIconSvg}>{icons[name]}</svg>;
};

const StarRating = ({ rating }) => (
  <div className={styles.stars}>
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < rating ? "var(--color-accent)" : "none"} stroke="var(--color-accent)" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))}
  </div>
);

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("4");
  const sectionRefs = useRef([]);

  // Auto-rotate hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const sections = document.querySelectorAll(`.${styles.animateOnScroll}`);
    sections.forEach((el) => observer.observe(el));
    return () => sections.forEach((el) => observer.unobserve(el));
  }, []);

  const handleQuickBook = () => {
    const params = new URLSearchParams();
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    if (guests) params.set("guests", guests);
    window.location.href = `/booking?${params.toString()}`;
  };

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className={styles.hero}>
        <div className={styles.heroSlider}>
          {heroSlides.map((slide, i) => (
            <div
              key={i}
              className={`${styles.heroSlide} ${i === currentSlide ? styles.heroSlideActive : ""}`}
            >
              <Image
                src={slide.src}
                alt={slide.label}
                fill
                priority={i === 0}
                style={{ objectFit: "cover" }}
                sizes="100vw"
              />
            </div>
          ))}
          <div className={styles.heroOverlay} />
        </div>

        <div className={`container ${styles.heroContent}`}>
          <StarRating rating={5} />
          <h1 className={styles.heroTitle}>
            <span className={styles.heroBengali}>শান্তিম ভিলা</span>
            Your Peaceful Homestay in Guwahati
          </h1>
          <p className={styles.heroSubtitle}>
            A fully furnished 4BHK AC villa with modern amenities, warm hospitality,
            and a peaceful stay close to the city.
          </p>
          <div className={styles.heroCta}>
            <Link href="/booking" className="btn btn-primary">
              Book Now
            </Link>
            <Link href="/rooms" className="btn btn-secondary">
              View Rooms
            </Link>
          </div>

          {/* Slide indicators */}
          <div className={styles.slideIndicators}>
            {heroSlides.map((slide, i) => (
              <button
                key={i}
                className={`${styles.indicator} ${i === currentSlide ? styles.indicatorActive : ""}`}
                onClick={() => setCurrentSlide(i)}
                aria-label={slide.label}
              />
            ))}
          </div>

          {/* Slide label */}
          <div className={styles.slideLabel}>
            {heroSlides[currentSlide].label}
          </div>
        </div>

        {/* Slide arrows */}
        <button className={`${styles.slideArrow} ${styles.slideArrowLeft}`} onClick={() => setCurrentSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)} aria-label="Previous slide">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button className={`${styles.slideArrow} ${styles.slideArrowRight}`} onClick={() => setCurrentSlide((currentSlide + 1) % heroSlides.length)} aria-label="Next slide">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </section>

      {/* ===== QUICK BOOKING BAR ===== */}
      <section className={styles.bookingBar}>
        <div className={`container ${styles.bookingBarInner}`}>
          <div className={styles.bookingField}>
            <label className={styles.bookingLabel}>CHECK-IN</label>
            <input
              type="date"
              className={styles.bookingInput}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>
          <div className={styles.bookingDivider} />
          <div className={styles.bookingField}>
            <label className={styles.bookingLabel}>CHECK-OUT</label>
            <input
              type="date"
              className={styles.bookingInput}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>
          <div className={styles.bookingDivider} />
          <div className={styles.bookingField}>
            <label className={styles.bookingLabel}>GUESTS</label>
            <select
              className={styles.bookingSelect}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary" onClick={handleQuickBook}>
            Book Now
          </button>
        </div>
      </section>

      {/* ===== VIDEO TOUR SECTION ===== */}
      <section className={`section ${styles.videoTour}`}>
        <div className="container">
          <div className={`section-header ${styles.animateOnScroll}`}>
            <h2>Take a Virtual Tour</h2>
            <div className="section-divider"><span>✦</span></div>
            <p>Experience the beauty and comfort of Shantim Villa</p>
          </div>
          <div className={`${styles.videoWrapper} ${styles.animateOnScroll}`}>
            <video 
              controls 
              className={styles.promoVideo} 
              poster="/images/main-entrance-view.jpeg"
            >
              <source src="/videos/promovideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className={`section ${styles.about}`}>
        <div className={`container ${styles.aboutGrid}`}>
          <div className={`${styles.aboutContent} ${styles.animateOnScroll}`}>
            <h2>Stay close to the heart of Guwahati</h2>
            <div className="section-divider" style={{ margin: "1rem 0 1.5rem" }}>
              <span>✦</span>
            </div>
            <p>
              Nestled in the tranquil Joymati Nagar locality of Pandu, <strong>Shantim Villa Homestay</strong> offers
              a fully furnished 4BHK AC villa perfect for families, groups, and travellers seeking a homely yet
              comfortable stay in Guwahati.
            </p>
            <p>
              Located conveniently close to the iconic <strong>Kamakhya Temple</strong>, our homestay provides easy
              access to key tourist attractions, shopping centres, and local sightseeing spots. The entire villa is
              yours — 4 bedrooms, 3 bathrooms, a fully equipped kitchen, and a spacious hall.
            </p>
            <p>
              Whether you&apos;re visiting for pilgrimage, business, or leisure, enjoy clean, well-appointed rooms
              designed for your comfort. Experience warm hospitality, seamless connectivity with high-speed Wi-Fi,
              and 24/7 service ensuring a memorable stay.
            </p>
            <Link href="/gallery" className="btn btn-outline" style={{ marginTop: "0.5rem" }}>
              See the Gallery
            </Link>
          </div>

          <div className={`${styles.aboutServices} ${styles.animateOnScroll}`}>
            <h3 className={styles.servicesTitle}>Featured Services</h3>
            <div className={styles.servicesDivider} />
            <ul className={styles.servicesList}>
              {services.map((s) => (
                <li key={s.label} className={styles.serviceItem}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {s.label}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-outline" style={{ marginTop: "1rem", width: "100%" }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ===== VILLA HIGHLIGHTS ===== */}
      <section className={`section ${styles.highlights}`}>
        <div className="container">
          <div className={`section-header ${styles.animateOnScroll}`}>
            <h2>Your Home Away From Home</h2>
            <div className="section-divider"><span>✦</span></div>
            <p>Everything you need for a comfortable and memorable stay</p>
          </div>

          <div className={`${styles.highlightsGrid} ${styles.animateOnScroll}`}>
            <div className={styles.highlightCard}>
              <div className={styles.highlightImageWrap}>
                <Image src="/images/room-view.jpeg" alt="Master Bedroom" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className={styles.highlightContent}>
                <h3>Spacious Bedrooms</h3>
                <p>4 well-furnished bedrooms with 7 comfortable beds, AC, ceiling fans, and ample storage space.</p>
                <div className={styles.highlightMeta}>
                  <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    Up to 8 Guests
                  </span>
                  <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 12h20"/></svg>
                    7 Beds
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.highlightCard}>
              <div className={styles.highlightImageWrap}>
                <Image src="/images/kitchen.jpeg" alt="Fully Equipped Kitchen" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className={styles.highlightContent}>
                <h3>Fully Equipped Kitchen</h3>
                <p>Prepare your own meals in our spacious kitchen featuring a stove, refrigerator, cookware, and dining essentials.</p>
                <div className={styles.highlightMeta}>
                  <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>
                    Cookware
                  </span>
                  <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                    Dining Area
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.highlightCard}>
              <div className={styles.highlightImageWrap}>
                <Image src="/images/toilet-w-bathtub.jpeg" alt="Modern Bathrooms" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className={styles.highlightContent}>
                <h3>Modern Bathrooms</h3>
                <p>3 clean and hygienic bathrooms featuring modern fittings, western toilets, and a relaxing bathtub.</p>
                <div className={styles.highlightMeta}>
                  <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                    Hygienic
                  </span>
                  <span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.5 12.5l8-8a4.95 4.95 0 0 1 7 7l-8 8a4.95 4.95 0 0 1-7-7z"/><path d="M8.5 8.5l7 7"/></svg>
                    Bathtub
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING SECTION ===== */}
      <section className={`section ${styles.pricing}`}>
        <div className="container">
          <div className={`${styles.pricingCard} ${styles.animateOnScroll}`}>
            <div className={styles.pricingLeft}>
              <span className={styles.pricingBadge}>Best Value</span>
              <h2>Entire Villa</h2>
              <p className={styles.pricingDesc}>4BHK • 3 Bathrooms • 7 Beds • Up to 8 Guests</p>
              <div className={styles.priceWrap}>
                <span className={styles.priceFrom}>FROM</span>
                <span className={styles.priceAmount}>₹8,000</span>
                <span className={styles.priceUnit}>/night</span>
              </div>
              <div className={styles.discountBadge}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
                10% Discount on multi-night bookings
              </div>
              <Link href="/booking" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
                Book Your Stay
              </Link>
            </div>
            <div className={styles.pricingRight}>
              <h4>What&apos;s Included</h4>
              <ul className={styles.includedList}>
                {[
                  "Entire 4BHK villa (private use)",
                  "Air conditioning in all rooms",
                  "Fully equipped kitchen",
                  "High-speed WiFi",
                  "Smart TV with cable",
                  "Free covered parking",
                  "Clean linens & towels",
                  "24/7 host support",
                ].map((item) => (
                  <li key={item}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Events section */}
          <div className={`${styles.eventsCard} ${styles.animateOnScroll}`}>
            <div className={styles.eventsIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <div className={styles.eventsContent}>
              <h3>Gatherings & Events</h3>
              <p>Host small gatherings and family events at Shantim Villa. Prior approval from management is required.</p>
              <div className={styles.eventPackages}>
                <div className={styles.eventPackage}>
                  <span className={styles.packageLabel}>Package A</span>
                  <span className={styles.packageDesc}>Hall + Kitchen + Toilets</span>
                  <span className={styles.packagePrice}>₹7,000</span>
                </div>
                <div className={styles.eventPackage}>
                  <span className={styles.packageLabel}>Package B</span>
                  <span className={styles.packageDesc}>Hall + Kitchen + Toilets + Bedrooms</span>
                  <span className={styles.packagePrice}>₹7,000 + ₹2,000/bedroom</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className={`section ${styles.testimonials}`}>
        <div className="container">
          <div className={`section-header ${styles.animateOnScroll}`}>
            <h2>What Our Guests Say</h2>
            <div className="section-divider"><span>✦</span></div>
            <p>Real experiences from our valued guests</p>
          </div>

          <div className={`${styles.testimonialGrid} ${styles.animateOnScroll}`}>
            {testimonials.map((t, i) => (
              <div key={i} className={styles.testimonialCard}>
                <div className={styles.testimonialQuote}>&ldquo;</div>
                <p className={styles.testimonialText}>{t.text}</p>
                <StarRating rating={t.rating} />
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className={styles.testimonialName}>{t.name}</div>
                    <div className={styles.testimonialLocation}>{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className={styles.cta}>
        <div className={`container ${styles.ctaContent}`}>
          <h2>Ready for a Peaceful Stay?</h2>
          <p>Book your stay at Shantim Villa and experience the warmth of a home away from home.</p>
          <div className={styles.ctaButtons}>
            <Link href="/booking" className="btn btn-primary">
              Book Your Stay
            </Link>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.11.546 4.094 1.504 5.822L0 24l6.335-1.652A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.882 0-3.674-.508-5.24-1.47l-.376-.224-3.896 1.021 1.04-3.797-.246-.39A9.726 9.726 0 0 1 2.25 12 9.75 9.75 0 1 1 12 21.75z"/></svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
